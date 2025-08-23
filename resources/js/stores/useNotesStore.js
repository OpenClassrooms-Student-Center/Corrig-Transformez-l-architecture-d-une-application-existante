import { create } from 'zustand';
import axios from 'axios';

const useNotesStore = create((set, get) => ({
    // State
    notes: [],
    loading: false,
    message: '',
    text: '',

    // Actions
    setText: (text) => set({ text }),
    
    setMessage: (message) => {
        set({ message });
        // Clear message after 3 seconds
        setTimeout(() => {
            set({ message: '' });
        }, 3000);
    },

    clearMessage: () => set({ message: '' }),

    loadNotes: async () => {
        set({ loading: true });
        try {
            const response = await axios.get('/api/notes');
            set({ notes: response.data, loading: false });
        } catch (error) {
            console.error('Error loading notes:', error);
            get().setMessage('Error loading notes');
            set({ loading: false });
        }
    },

    addNote: async (text) => {
        if (!text.trim()) return;

        set({ loading: true });
        try {
            const response = await axios.post('/api/notes', { text });
            get().setMessage(response.data.message);
            set({ text: '', loading: false });
            // Reload notes after adding
            await get().loadNotes();
        } catch (error) {
            console.error('Error creating note:', error);
            get().setMessage('Error creating note');
            set({ loading: false });
        }
    },

    deleteNote: async (noteId) => {
        try {
            await axios.delete(`/api/notes/${noteId}`);
            get().setMessage('Note deleted successfully');
            // Reload notes after deleting
            await get().loadNotes();
        } catch (error) {
            console.error('Error deleting note:', error);
            get().setMessage('Error deleting note');
        }
    },
}));

export default useNotesStore;