<?php

namespace App\Http\Controllers;

use App\DTOs\CreateNoteDTO;
use App\Http\Requests\StoreNoteRequest;
use App\Models\Note;
use App\Services\NoteService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class NoteController extends Controller
{
    public function __construct(
        private readonly NoteService $noteService
    ) {
    }

    public function index(): JsonResponse
    {
        $notes = $this->noteService->getAllNotesForUser(Auth::id());
        
        return response()->json($notes);
    }

    public function store(StoreNoteRequest $request): JsonResponse
    {
        $dto = CreateNoteDTO::fromRequest($request->validated(), Auth::id());
        $note = $this->noteService->createNote($dto);

        return response()->json([
            'message' => 'Note created successfully',
            'note' => $note
        ], 201);
    }

    public function destroy(Note $note): JsonResponse
    {
        try {
            $this->noteService->deleteNote($note, Auth::id());
            return response()->json(['message' => 'Note deleted successfully']);
        } catch (\Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException $e) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
    }
}