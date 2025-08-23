<?php

namespace App\Services;

use App\DTOs\CreateNoteDTO;
use App\Models\Note;
use App\Repositories\Contracts\NoteRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;

class NoteService
{
    public function __construct(
        private readonly NoteRepositoryInterface $noteRepository
    ) {
    }

    public function getAllNotesForUser(int $userId): Collection
    {
        return $this->noteRepository->findByUser($userId);
    }

    public function createNote(CreateNoteDTO $dto): Note
    {
        return $this->noteRepository->create($dto->toArray());
    }

    public function deleteNote(Note $note, int $userId): bool
    {
        if ($note->user_id !== $userId) {
            throw new AccessDeniedHttpException('You can only delete your own notes');
        }

        return $this->noteRepository->delete($note);
    }

    public function findNoteForUser(int $noteId, int $userId): ?Note
    {
        return $this->noteRepository->findByIdAndUser($noteId, $userId);
    }
}