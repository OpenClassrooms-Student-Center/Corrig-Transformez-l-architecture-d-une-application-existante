<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class NoteController extends Controller
{
    public function index()
    {
        $notes = Note::where('user_id', Auth::id())->latest()->get();
        
        return response()->json($notes);
    }

    public function store(Request $request)
    {
        $request->validate([
            'text' => 'required|string',
        ]);

        $note = Note::create([
            'user_id' => Auth::id(),
            'text' => $request->text,
        ]);

        return response()->json([
            'message' => 'Note created successfully',
            'note' => $note
        ], 201);
    }

    public function destroy(Note $note)
    {
        // Ensure user can only delete their own notes
        if ($note->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $note->delete();

        return response()->json(['message' => 'Note deleted successfully']);
    }
}