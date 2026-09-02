<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string|null $subject
 * @property string $message
 * @property string|null $ip
 */
class ContactMessage extends Model
{
    /** @var list<string> */
    protected $fillable = ['name', 'email', 'subject', 'message', 'ip'];
}
