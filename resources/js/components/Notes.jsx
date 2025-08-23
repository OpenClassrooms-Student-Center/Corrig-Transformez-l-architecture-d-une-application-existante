import React, { useEffect } from 'react';
import axios from 'axios';
import useNotesStore from '../stores/useNotesStore.js';

const Notes = () => {
    const { 
        notes, 
        text, 
        message, 
        loading, 
        setText, 
        loadNotes, 
        addNote, 
        deleteNote 
    } = useNotesStore();

    // Setup axios defaults for CSRF
    useEffect(() => {
        const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        if (token) {
            axios.defaults.headers.common['X-CSRF-TOKEN'] = token;
        }
        axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
        
        loadNotes();
    }, [loadNotes]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addNote(text);
    };

    const handleDelete = async (noteId) => {
        await deleteNote(noteId);
    };

    return (
        <div className="space-y-4">
            {message && (
                <div className="text-green-600">{message}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-2">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Write your note..."
                    className="w-full border p-2"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={loading || !text.trim()}
                    className="bg-blue-500 text-white px-4 py-2 disabled:opacity-50"
                >
                    {loading ? 'Adding...' : 'Add Note'}
                </button>
            </form>

            <hr />

            <h2 className="text-xl font-bold">Your Notes</h2>

            {notes.length === 0 ? (
                <p className="text-gray-500">No notes yet. Create your first note above!</p>
            ) : (
                notes.map((note) => (
                    <div key={note.id} className="border p-3 flex justify-between items-start">
                        <div>
                            <p>{note.text}</p>
                        </div>
                        <button
                            onClick={() => handleDelete(note.id)}
                            className="text-red-500 text-sm hover:text-red-700"
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default Notes;