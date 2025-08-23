import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Notes from '../../components/Notes.jsx';
import useNotesStore from '../../stores/useNotesStore.js';

// Mock the Zustand store
vi.mock('../../stores/useNotesStore.js');

describe('Notes Component', () => {
  const mockStore = {
    notes: [],
    text: '',
    message: '',
    loading: false,
    setText: vi.fn(),
    loadNotes: vi.fn(),
    addNote: vi.fn(),
    deleteNote: vi.fn()
  };

  beforeEach(() => {
    vi.clearAllMocks();
    useNotesStore.mockReturnValue(mockStore);
  });

  it('renders empty state when no notes', () => {
    render(<Notes />);
    
    expect(screen.getByText('No notes yet. Create your first note above!')).toBeInTheDocument();
    expect(screen.getByText('Your Notes')).toBeInTheDocument();
  });

  it('renders notes list when notes exist', () => {
    const notesWithData = {
      ...mockStore,
      notes: [
        { id: 1, text: 'First note' },
        { id: 2, text: 'Second note' }
      ]
    };
    useNotesStore.mockReturnValue(notesWithData);
    
    render(<Notes />);
    
    expect(screen.getByText('First note')).toBeInTheDocument();
    expect(screen.getByText('Second note')).toBeInTheDocument();
    expect(screen.getAllByText('Delete')).toHaveLength(2);
  });

  it('displays success message when present', () => {
    const storeWithMessage = {
      ...mockStore,
      message: 'Note created successfully'
    };
    useNotesStore.mockReturnValue(storeWithMessage);
    
    render(<Notes />);
    
    expect(screen.getByText('Note created successfully')).toBeInTheDocument();
  });

  it('calls setText when typing in textarea', async () => {
    render(<Notes />);
    
    const textarea = screen.getByPlaceholderText('Write your note...');
    fireEvent.change(textarea, { target: { value: 'Test content' } });
    
    expect(mockStore.setText).toHaveBeenCalledWith('Test content');
  });

  it('calls addNote when form is submitted', async () => {
    const storeWithText = {
      ...mockStore,
      text: 'Test note'
    };
    useNotesStore.mockReturnValue(storeWithText);
    
    render(<Notes />);
    
    const submitButton = screen.getByRole('button', { name: /add note/i });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(mockStore.addNote).toHaveBeenCalledWith('Test note');
    });
  });

  it('disables submit button when loading', () => {
    const loadingStore = {
      ...mockStore,
      loading: true
    };
    useNotesStore.mockReturnValue(loadingStore);
    
    render(<Notes />);
    
    const submitButton = screen.getByRole('button', { name: /adding/i });
    expect(submitButton).toBeDisabled();
    expect(submitButton).toHaveTextContent('Adding...');
  });

  it('disables submit button when text is empty', () => {
    const emptyTextStore = {
      ...mockStore,
      text: ''
    };
    useNotesStore.mockReturnValue(emptyTextStore);
    
    render(<Notes />);
    
    const submitButton = screen.getByRole('button', { name: /add note/i });
    expect(submitButton).toBeDisabled();
  });

  it('enables submit button when text is provided', () => {
    const storeWithText = {
      ...mockStore,
      text: 'Some text'
    };
    useNotesStore.mockReturnValue(storeWithText);
    
    render(<Notes />);
    
    const submitButton = screen.getByRole('button', { name: /add note/i });
    expect(submitButton).not.toBeDisabled();
  });

  it('calls deleteNote when delete button is clicked', async () => {
    const user = userEvent.setup();
    const storeWithNotes = {
      ...mockStore,
      notes: [{ id: 1, text: 'Test note' }]
    };
    useNotesStore.mockReturnValue(storeWithNotes);
    
    render(<Notes />);
    
    const deleteButton = screen.getByText('Delete');
    await user.click(deleteButton);
    
    expect(mockStore.deleteNote).toHaveBeenCalledWith(1);
  });

  it('calls loadNotes on component mount', () => {
    render(<Notes />);
    
    expect(mockStore.loadNotes).toHaveBeenCalled();
  });

  it('disables textarea when loading', () => {
    const loadingStore = {
      ...mockStore,
      loading: true
    };
    useNotesStore.mockReturnValue(loadingStore);
    
    render(<Notes />);
    
    const textarea = screen.getByPlaceholderText('Write your note...');
    expect(textarea).toBeDisabled();
  });
});