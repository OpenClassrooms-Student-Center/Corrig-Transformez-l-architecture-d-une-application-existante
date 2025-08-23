<?php

use App\Models\Note;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->user = User::factory()->create();
});

it('can fetch notes for authenticated user', function () {
    // Create notes for this user
    Note::factory()->count(3)->create(['user_id' => $this->user->id]);
    
    // Create notes for another user (should not be returned)
    $otherUser = User::factory()->create();
    Note::factory()->count(2)->create(['user_id' => $otherUser->id]);

    $response = $this->actingAs($this->user)
        ->getJson('/api/notes');

    $response->assertStatus(200)
        ->assertJsonCount(3);
});

it('can create a new note', function () {
    $noteData = ['text' => 'Test note content'];

    $response = $this->actingAs($this->user)
        ->postJson('/api/notes', $noteData);

    $response->assertStatus(201)
        ->assertJson([
            'message' => 'Note created successfully',
            'note' => [
                'text' => 'Test note content',
                'user_id' => $this->user->id
            ]
        ]);

    $this->assertDatabaseHas('notes', [
        'text' => 'Test note content',
        'user_id' => $this->user->id
    ]);
});

it('validates note text is required', function () {
    $response = $this->actingAs($this->user)
        ->postJson('/api/notes', ['text' => '']);

    $response->assertStatus(422)
        ->assertJsonValidationErrors(['text']);
});

it('validates note text maximum length', function () {
    $longText = str_repeat('a', 1001); // Over 1000 characters

    $response = $this->actingAs($this->user)
        ->postJson('/api/notes', ['text' => $longText]);

    $response->assertStatus(422)
        ->assertJsonValidationErrors(['text']);
});

it('can delete own note', function () {
    $note = Note::factory()->create(['user_id' => $this->user->id]);

    $response = $this->actingAs($this->user)
        ->deleteJson("/api/notes/{$note->id}");

    $response->assertStatus(200)
        ->assertJson(['message' => 'Note deleted successfully']);

    $this->assertDatabaseMissing('notes', ['id' => $note->id]);
});

it('cannot delete another users note', function () {
    $otherUser = User::factory()->create();
    $note = Note::factory()->create(['user_id' => $otherUser->id]);

    $response = $this->actingAs($this->user)
        ->deleteJson("/api/notes/{$note->id}");

    $response->assertStatus(403)
        ->assertJson(['message' => 'Unauthorized']);

    $this->assertDatabaseHas('notes', ['id' => $note->id]);
});

it('requires authentication for all endpoints', function () {
    $this->getJson('/api/notes')->assertStatus(401);
    $this->postJson('/api/notes', ['text' => 'test'])->assertStatus(401);
    $this->deleteJson('/api/notes/1')->assertStatus(401);
});