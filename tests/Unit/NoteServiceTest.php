<?php

use App\DTOs\CreateNoteDTO;
use App\Models\Note;
use App\Repositories\Contracts\NoteRepositoryInterface;
use App\Services\NoteService;
use Illuminate\Database\Eloquent\Collection;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;

beforeEach(function () {
    $this->repository = Mockery::mock(NoteRepositoryInterface::class);
    $this->service = new NoteService($this->repository);
});

it('can get all notes for user', function () {
    $note1 = new Note(['user_id' => 1, 'text' => 'Note 1']);
    $note2 = new Note(['user_id' => 1, 'text' => 'Note 2']);
    $notes = new Collection([$note1, $note2]);

    $this->repository->shouldReceive('findByUser')
        ->with(1)
        ->once()
        ->andReturn($notes);

    $result = $this->service->getAllNotesForUser(1);

    expect($result)->toBe($notes);
});

it('can create note', function () {
    $dto = new CreateNoteDTO('Test note', 1);
    $note = new Note(['text' => 'Test note', 'user_id' => 1]);

    $this->repository->shouldReceive('create')
        ->with(['text' => 'Test note', 'user_id' => 1])
        ->once()
        ->andReturn($note);

    $result = $this->service->createNote($dto);

    expect($result)->toBe($note);
});

it('can delete own note', function () {
    $note = new Note(['user_id' => 1, 'text' => 'Test note']);

    $this->repository->shouldReceive('delete')
        ->with($note)
        ->once()
        ->andReturn(true);

    $result = $this->service->deleteNote($note, 1);

    expect($result)->toBeTrue();
});

it('cannot delete another users note', function () {
    $note = new Note(['user_id' => 2, 'text' => 'Test note']); // Different user

    $this->repository->shouldNotReceive('delete');

    expect(fn() => $this->service->deleteNote($note, 1))
        ->toThrow(AccessDeniedHttpException::class, 'You can only delete your own notes');
});

it('can find note for user', function () {
    $note = new Note(['user_id' => 1, 'text' => 'Test note']);

    $this->repository->shouldReceive('findByIdAndUser')
        ->with(1, 1)
        ->once()
        ->andReturn($note);

    $result = $this->service->findNoteForUser(1, 1);

    expect($result)->toBe($note);
});