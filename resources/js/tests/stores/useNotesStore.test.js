import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import axios from 'axios';
import useNotesStore from '../../stores/useNotesStore.js';

vi.mock('axios');
const mockAxios = axios;

describe('useNotesStore', () => {
  beforeEach(() => {
    // Reset store state
    useNotesStore.setState({
      notes: [],
      loading: false,
      message: '',
      text: ''
    });
    
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  it('initializes with empty state', () => {
    const { result } = renderHook(() => useNotesStore());
    
    expect(result.current.notes).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(result.current.message).toBe('');
    expect(result.current.text).toBe('');
  });

  it('can set text', () => {
    const { result } = renderHook(() => useNotesStore());
    
    act(() => {
      result.current.setText('Test note');
    });
    
    expect(result.current.text).toBe('Test note');
  });

  it('can set and auto-clear message', async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useNotesStore());
    
    act(() => {
      result.current.setMessage('Test message');
    });
    
    expect(result.current.message).toBe('Test message');
    
    // Fast-forward 3 seconds
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    
    expect(result.current.message).toBe('');
    
    vi.useRealTimers();
  });

  it('can load notes successfully', async () => {
    const mockNotes = [
      { id: 1, text: 'Note 1' },
      { id: 2, text: 'Note 2' }
    ];
    
    mockAxios.get.mockResolvedValue({ data: mockNotes });
    
    const { result } = renderHook(() => useNotesStore());
    
    await act(async () => {
      await result.current.loadNotes();
    });
    
    expect(mockAxios.get).toHaveBeenCalledWith('/api/notes');
    expect(result.current.notes).toEqual(mockNotes);
    expect(result.current.loading).toBe(false);
  });

  it('handles load notes error', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockAxios.get.mockRejectedValue(new Error('Network error'));
    
    const { result } = renderHook(() => useNotesStore());
    
    await act(async () => {
      await result.current.loadNotes();
    });
    
    expect(result.current.message).toBe('Error loading notes');
    expect(result.current.loading).toBe(false);
    
    consoleError.mockRestore();
  });

  it('can add note successfully', async () => {
    const mockResponse = { data: { message: 'Note created successfully' } };
    const mockNotes = [{ id: 1, text: 'New note' }];
    
    mockAxios.post.mockResolvedValue(mockResponse);
    mockAxios.get.mockResolvedValue({ data: mockNotes });
    
    const { result } = renderHook(() => useNotesStore());
    
    // Set initial text
    act(() => {
      result.current.setText('New note');
    });
    
    await act(async () => {
      await result.current.addNote('New note');
    });
    
    expect(mockAxios.post).toHaveBeenCalledWith('/api/notes', { text: 'New note' });
    expect(result.current.text).toBe('');
    expect(result.current.message).toBe('Note created successfully');
    expect(result.current.loading).toBe(false);
  });

  it('does not add empty note', async () => {
    const { result } = renderHook(() => useNotesStore());
    
    await act(async () => {
      await result.current.addNote('   ');
    });
    
    expect(mockAxios.post).not.toHaveBeenCalled();
  });

  it('can delete note successfully', async () => {
    const mockNotes = [{ id: 2, text: 'Remaining note' }];
    
    mockAxios.delete.mockResolvedValue({ data: { message: 'Note deleted successfully' } });
    mockAxios.get.mockResolvedValue({ data: mockNotes });
    
    const { result } = renderHook(() => useNotesStore());
    
    await act(async () => {
      await result.current.deleteNote(1);
    });
    
    expect(mockAxios.delete).toHaveBeenCalledWith('/api/notes/1');
    expect(result.current.message).toBe('Note deleted successfully');
  });

  it('handles delete note error', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockAxios.delete.mockRejectedValue(new Error('Delete failed'));
    
    const { result } = renderHook(() => useNotesStore());
    
    await act(async () => {
      await result.current.deleteNote(1);
    });
    
    expect(result.current.message).toBe('Error deleting note');
    
    consoleError.mockRestore();
  });
});