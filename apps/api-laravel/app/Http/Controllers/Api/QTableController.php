<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\QTableMergeRequest;
use App\Models\QState;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class QTableController extends Controller
{
    private const string GAME = 'ttt';

    private const int MAX_ROWS = 6000;

    private const int CACHE_TTL = 300;

    public function show(): JsonResponse
    {
        /** @var array{game: string, states: list<array{state: string, q: array<int, float>, visits: int}>, total_visits: int} $payload */
        $payload = Cache::remember('qtable.'.self::GAME, self::CACHE_TTL, function (): array {
            $states = QState::query()
                ->where('game', self::GAME)
                ->orderByDesc('visits')
                ->limit(self::MAX_ROWS)
                ->get(['state', 'q', 'visits']);

            return [
                'game' => self::GAME,
                'states' => $states->map(fn (QState $state): array => [
                    'state' => $state->state,
                    'q' => $state->q,
                    'visits' => $state->visits,
                ])->all(),
                'total_visits' => (int) QState::query()->where('game', self::GAME)->sum('visits'),
            ];
        });

        return response()->json($payload);
    }

    public function merge(QTableMergeRequest $request): JsonResponse
    {
        /** @var list<array{state: string, q: array<int, float>, visits: int}> $states */
        $states = $request->validated('states');

        /** @var Collection<string, array{state: string, q: array<int, float>, visits: int}> $incoming */
        $incoming = (new Collection($states))->keyBy('state');

        DB::transaction(function () use ($incoming): void {
            /** @var Collection<string, QState> $existing */
            $existing = QState::query()
                ->where('game', self::GAME)
                ->whereIn('state', $incoming->keys())
                ->lockForUpdate()
                ->get()
                ->keyBy('state');

            foreach ($incoming as $state => $row) {
                $current = $existing->get($state);

                if (! $current instanceof QState) {
                    QState::query()->create([
                        'game' => self::GAME,
                        'state' => $state,
                        'q' => $this->clamp($row['q']),
                        'visits' => $row['visits'],
                    ]);

                    continue;
                }

                $current->update([
                    'q' => $this->weightedAverage(
                        $current->q,
                        $current->visits,
                        $this->clamp($row['q']),
                        $row['visits'],
                    ),
                    'visits' => min(1_000_000, $current->visits + $row['visits']),
                ]);
            }
        });

        Cache::forget('qtable.'.self::GAME);

        return response()->json(['ok' => true, 'merged' => $incoming->count()]);
    }

    /**
     * @param  array<int, float>  $q
     * @return array<int, float>
     */
    private function clamp(array $q): array
    {
        return array_map(
            static fn (float|int|string $value): float => max(-1.0, min(1.0, (float) $value)),
            $q,
        );
    }

    /**
     * @param  array<int, float>  $current
     * @param  array<int, float>  $incoming
     * @return array<int, float>
     */
    private function weightedAverage(array $current, int $currentWeight, array $incoming, int $incomingWeight): array
    {
        $total = max(1, $currentWeight + $incomingWeight);

        return array_map(
            static fn (int $i): float => round(
                (($current[$i] ?? 0.0) * $currentWeight + ($incoming[$i] ?? 0.0) * $incomingWeight) / $total,
                6,
            ),
            range(0, 8),
        );
    }
}
