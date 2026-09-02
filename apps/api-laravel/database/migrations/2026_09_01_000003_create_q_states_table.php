<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('q_states', function (Blueprint $table) {
            $table->id();
            $table->string('game', 32)->index();
            $table->string('state', 64);
            $table->json('q');
            $table->unsignedInteger('visits')->default(0);
            $table->timestamps();

            $table->unique(['game', 'state']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('q_states');
    }
};
