<?php

namespace App\Livewire;

use Livewire\Component;
use App\Models\Note;
use Illuminate\Support\Facades\Auth;

class Notes extends Component
{
    public $notes;
    public $text = '';

    protected $rules = [
        'text' => 'required|string',
    ];

    public function mount()
    {
        $this->loadNotes();
    }

    public function loadNotes()
    {
        $this->notes = Note::where('user_id', Auth::id())->latest()->get();
    }

    public function save()
    {
        $this->validate();

        Note::create([
            'user_id' => Auth::id(),
            'text' => $this->text,
        ]);

        $this->text = '';

        $this->loadNotes();

        session()->flash('message', 'Note added.');
    }

    public function delete($noteId)
    {
        Note::where('id', $noteId)->where('user_id', Auth::id())->delete();
        $this->loadNotes();
    }

    public function render()
    {
        return view('livewire.notes');
    }
}
