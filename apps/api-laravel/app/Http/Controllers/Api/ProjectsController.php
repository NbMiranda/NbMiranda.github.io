<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class ProjectsController extends Controller
{
    private const string USER = 'NbMiranda';

    private const int TTL = 60 * 60 * 6;

    public function __invoke(): JsonResponse
    {
        /** @var list<array{name: string, description: string|null, url: string, language: string|null, stars: int, updated_at: string}> $projects */
        $projects = Cache::remember('github.repos', self::TTL, static function (): array {
            $response = Http::timeout(8)
                ->acceptJson()
                ->get('https://api.github.com/users/'.self::USER.'/repos', [
                    'sort' => 'updated',
                    'per_page' => 12,
                ]);

            if ($response->failed()) {
                return [];
            }

            /** @var list<array<string, mixed>> $repos */
            $repos = $response->json();

            return collect($repos)
                ->reject(static fn (array $repo): bool => (bool) ($repo['fork'] ?? false))
                ->map(static fn (array $repo): array => [
                    'name' => (string) $repo['name'],
                    'description' => $repo['description'] === null ? null : (string) $repo['description'],
                    'url' => (string) $repo['html_url'],
                    'language' => $repo['language'] === null ? null : (string) $repo['language'],
                    'stars' => (int) $repo['stargazers_count'],
                    'updated_at' => (string) $repo['updated_at'],
                ])
                ->values()
                ->all();
        });

        return response()->json(['data' => $projects]);
    }
}
