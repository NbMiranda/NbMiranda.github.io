<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class QTableMergeRequest extends FormRequest
{
    public const int MAX_STATES = 100;

    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, list<string>> */
    public function rules(): array
    {
        return [
            'states' => ['required', 'array', 'min:1', 'max:'.self::MAX_STATES],
            'states.*.state' => ['required', 'string', 'size:9', 'regex:/^[xo.]{9}$/'],
            'states.*.visits' => ['required', 'integer', 'min:1', 'max:1000'],
            'states.*.q' => ['required', 'array', 'size:9'],
            'states.*.q.*' => ['required', 'numeric', 'between:-1,1'],
        ];
    }
}
