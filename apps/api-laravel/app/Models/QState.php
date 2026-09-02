<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $game
 * @property string $state
 * @property array<int, float> $q
 * @property int $visits
 */
class QState extends Model
{
    /** @var list<string> */
    protected $fillable = ['game', 'state', 'q', 'visits'];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'q' => 'array',
            'visits' => 'integer',
        ];
    }
}
