import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Notes = () => {
    const [notes, setNotes] = useState([]);
    const [text, setText] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Setup axios defaults for CSRF
    useEffect(() => {
        const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
        if (token) {
            axios.defaults.headers.common['X-CSRF-TOKEN'] = token;
        }
        axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
        
        loadNotes();
    }, []);

    const loadNotes = async () => {
        try {
            const response = await axios.get('/api/notes');
            setNotes(response.data);
        } catch (error) {
            console.error('Error loading notes:', error);
            setMessage('Error loading notes');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        setLoading(true);
        try {
            const response = await axios.post('/api/notes', { text });
            setMessage(response.data.message);
            setText('');
            loadNotes();
        } catch (error) {
            console.error('Error creating note:', error);
            setMessage('Error creating note');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (noteId) => {
        try {
            await axios.delete(`/api/notes/${noteId}`);
            setMessage('Note deleted successfully');
            loadNotes();
        } catch (error) {
            console.error('Error deleting note:', error);
            setMessage('Error deleting note');
        }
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