import React from 'react';
import { createRoot } from 'react-dom/client';
import Notes from './components/Notes.jsx';

// Initialize React components
document.addEventListener('DOMContentLoaded', function() {
    // Mount Notes component if notes container exists
    const notesContainer = document.getElementById('react-notes');
    if (notesContainer) {
        const root = createRoot(notesContainer);
        root.render(<Notes />);
    }
});