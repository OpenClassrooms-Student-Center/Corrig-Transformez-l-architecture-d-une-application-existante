<?php

namespace App\DTOs;

class CreateNoteDTO
{
    public function __construct(
        public readonly string $text,
        public readonly int $userId
    ) {
    }

    public static function fromRequest(array $data, int $userId): self
    {
        return new self(
            text: $data['text'],
            userId: $userId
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