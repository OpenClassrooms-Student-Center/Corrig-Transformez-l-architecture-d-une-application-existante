<?php

namespace App\Repositories\Contracts;

use App\Models\Note;
use Illuminate\Database\Eloquent\Collection;

interface NoteRepositoryInterface
{
    public function findByUser(int $userId): Collection;
    
    public function create(array $data): Note;
    
    public function findByIdAndUser(int $noteId, int $userId): ?Note;
    
    public function delete(Note $note): bool;
}