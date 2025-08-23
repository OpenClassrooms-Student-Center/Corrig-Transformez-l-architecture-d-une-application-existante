<?php

namespace App\Repositories;

use App\Models\Note;
use App\Repositories\Contracts\NoteRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class NoteRepository implements NoteRepositoryInterface
{
    public function findByUser(int $userId): Collection
    {
        return Note::where('user_id', $userId)->latest()->get();
    }
    
    public function create(array $data): Note
    {
        return Note::create($data);
    }
    
    public function findByIdAndUser(int $noteId, int $userId): ?Note
    {
        return Note::where('id', $noteId)
            ->where('user_id', $userId)
            ->first();
    }
    
    public function delete(Note $note): bool
    {
        return $note->delete();
    }
}