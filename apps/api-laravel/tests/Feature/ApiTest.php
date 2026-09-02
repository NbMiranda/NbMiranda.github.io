<?php

declare(strict_types=1);

use App\Models\QState;
use App\Models\SiteStat;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;

uses(RefreshDatabase::class);

it('devolve o perfil', function () {
    $this->getJson('/api/profile')
        ->assertOk()
        ->assertJsonPath('name', 'Nathan Barros Miranda')
        ->assertJsonStructure(['stack' => ['backend', 'frontend', 'ai']]);
});

it('lista repositórios do github ignorando forks', function () {
    Http::fake([
        'api.github.com/*' => Http::response([
            ['name' => 'portifolio', 'description' => 'site', 'html_url' => 'u', 'language' => 'TypeScript', 'stargazers_count' => 3, 'updated_at' => '2026-01-01T00:00:00Z', 'fork' => false],
            ['name' => 'fork-qualquer', 'description' => null, 'html_url' => 'u2', 'language' => 'PHP', 'stargazers_count' => 0, 'updated_at' => '2026-01-01T00:00:00Z', 'fork' => true],
        ]),
    ]);

    $this->getJson('/api/projects')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.name', 'portifolio');
});

it('grava o contato e notifica por e-mail', function () {
    Mail::fake();
    config()->set('mail.contact_to', 'destino@example.com');

    $this->postJson('/api/contact', [
        'name' => 'Fulano',
        'email' => 'fulano@example.com',
        'subject' => 'Projeto novo',
        'message' => 'Quero um sistema sob medida, podemos conversar?',
    ])->assertCreated()->assertJsonPath('ok', true);

    $this->assertDatabaseHas('contact_messages', ['email' => 'fulano@example.com']);
});

it('recusa contato inválido', function () {
    $this->postJson('/api/contact', ['name' => '', 'email' => 'nao-e-email', 'message' => 'curto'])
        ->assertStatus(422)
        ->assertJsonValidationErrors(['name', 'email', 'message']);
});

it('recusa contato que preencheu o honeypot', function () {
    $this->postJson('/api/contact', [
        'name' => 'Bot',
        'email' => 'bot@example.com',
        'message' => 'mensagem suficientemente longa pra passar',
        'website' => 'http://spam.example',
    ])->assertStatus(422)->assertJsonValidationErrors(['website']);
});

it('aplica throttle no formulário de contato', function () {
    $payload = [
        'name' => 'Fulano',
        'email' => 'fulano@example.com',
        'message' => 'Mensagem longa o suficiente pra validar.',
    ];

    foreach (range(1, 5) as $i) {
        $this->postJson('/api/contact', $payload)->assertCreated();
    }

    $this->postJson('/api/contact', $payload)->assertStatus(429);
});

it('conta visitas', function () {
    $this->getJson('/api/stats')->assertOk()->assertJsonPath('visits', 0);
    $this->postJson('/api/stats/visit')->assertOk()->assertJsonPath('visits', 1);

    expect(SiteStat::find('visits')->value)->toBe(1);
});

it('cria estados novos na q-table coletiva', function () {
    $this->postJson('/api/qtable/merge', [
        'states' => [
            ['state' => '.........', 'q' => array_fill(0, 9, 0.1), 'visits' => 4],
        ],
    ])->assertOk()->assertJsonPath('merged', 1);

    $this->assertDatabaseHas('q_states', ['state' => '.........', 'visits' => 4]);
});

it('faz média ponderada ao mesclar estado existente', function () {
    QState::create(['game' => 'ttt', 'state' => 'x...o....', 'q' => array_fill(0, 9, 1.0), 'visits' => 10]);

    $this->postJson('/api/qtable/merge', [
        'states' => [
            ['state' => 'x...o....', 'q' => array_fill(0, 9, 0.0), 'visits' => 10],
        ],
    ])->assertOk();

    $state = QState::where('state', 'x...o....')->first();

    expect($state->visits)->toBe(20)
        ->and($state->q[0])->toEqualWithDelta(0.5, 0.0001);
});

it('recusa payload de q-table acima do limite', function () {
    $states = collect(range(1, 101))->map(fn () => [
        'state' => '.........',
        'q' => array_fill(0, 9, 0.5),
        'visits' => 1,
    ])->all();

    $this->postJson('/api/qtable/merge', ['states' => $states])
        ->assertStatus(422)
        ->assertJsonValidationErrors(['states']);
});

it('recusa valores de q fora de [-1,1]', function () {
    $this->postJson('/api/qtable/merge', [
        'states' => [['state' => '.........', 'q' => array_fill(0, 9, 99), 'visits' => 1]],
    ])->assertStatus(422);
});

it('devolve a q-table coletiva ordenada por visitas', function () {
    QState::create(['game' => 'ttt', 'state' => '.........', 'q' => array_fill(0, 9, 0.2), 'visits' => 3]);
    QState::create(['game' => 'ttt', 'state' => 'x........', 'q' => array_fill(0, 9, 0.4), 'visits' => 9]);

    $this->getJson('/api/qtable')
        ->assertOk()
        ->assertJsonPath('states.0.state', 'x........')
        ->assertJsonPath('total_visits', 12);
});
