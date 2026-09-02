<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteStat;
use Illuminate\Http\JsonResponse;

class StatsController extends Controller
{
    public function show(): JsonResponse
    {
        return response()->json($this->payload());
    }

    public function visit(): JsonResponse
    {
        $stat = SiteStat::query()->firstOrCreate(['key' => 'visits'], ['value' => 0]);
        $stat->increment('value');

        return response()->json($this->payload());
    }

    /** @return array<string, int> */
    private function payload(): array
    {
        /** @var array<string, int> $stats */
        $stats = SiteStat::query()
            ->pluck('value', 'key')
            ->map(static fn (int|string $value): int => (int) $value)
            ->all();

        return $stats + ['visits' => 0];
    }
}
