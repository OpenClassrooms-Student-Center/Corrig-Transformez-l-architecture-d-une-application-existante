<?php

namespace App\DTOs;

use App\Models\Note;

class NoteDTO
{
    public function __construct(
        public readonly string $text,
        public readonly int $userId
    ) {
    }

    public static function fromModel(Note $note): self
    {
        return new self(
            text: $note->text,
            userId: $note->user_id
        );
    }

    public function toArray(): array
    {
        return [
            'text' => $this->text,
            'user_id' => $this->userId,
        ];
    }
}