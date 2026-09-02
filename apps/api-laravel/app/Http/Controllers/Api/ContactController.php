<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactRequest;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Mail\Message;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function __invoke(ContactRequest $request): JsonResponse
    {
        /** @var array{name: string, email: string, subject?: string|null, message: string} $data */
        $data = $request->safe()->only(['name', 'email', 'subject', 'message']);

        $message = ContactMessage::query()->create([...$data, 'ip' => $request->ip()]);

        $recipient = config('mail.contact_to');

        if (is_string($recipient) && $recipient !== '') {
            $this->notify($recipient, $message);
        } else {
            Log::info('Contato recebido sem MAIL_CONTACT_TO configurado', ['id' => $message->id]);
        }

        return response()->json(['ok' => true, 'id' => $message->id], 201);
    }

    private function notify(string $recipient, ContactMessage $message): void
    {
        $body = sprintf(
            "De: %s <%s>\nAssunto: %s\n\n%s",
            $message->name,
            $message->email,
            $message->subject ?? '—',
            $message->message,
        );

        Mail::raw($body, static function (Message $mail) use ($recipient): void {
            $mail->to($recipient)->subject('Novo contato pelo portfólio');
        });
    }
}
