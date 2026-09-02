<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class ProfileController extends Controller
{
    public function __invoke(): JsonResponse
    {
        return response()->json($this->profile());
    }

    /** @return array<string, mixed> */
    private function profile(): array
    {
        return [
            'name' => 'Nathan Barros Miranda',
            'role' => 'Full Stack Developer (Sênior)',
            'company' => 'Pedbot',
            'location' => 'Curitiba / PR — Brasil',
            'degree' => 'Sistemas de Informação · UNIVEM',
            'github' => '@NbMiranda',
            'available' => true,
            'stack' => $this->stack(),
        ];
    }

    /** @return array<string, list<string>> */
    private function stack(): array
    {
        return [
            'backend' => ['Laravel', 'Node.js', 'NestJS', 'Python'],
            'frontend' => ['Vue.js', 'React', 'TypeScript'],
            'data' => ['PostgreSQL', 'MySQL', 'pgvector'],
            'infra' => ['Docker', 'Kubernetes', 'CI/CD'],
            'ai' => ['LangChain', 'LangGraph', 'RAG'],
        ];
    }
}
