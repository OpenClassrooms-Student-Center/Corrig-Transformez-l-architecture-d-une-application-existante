import '@testing-library/jest-dom';

// Mock axios for tests
import axios from 'axios';
vi.mock('axios');

// Global test utilities
global.mockAxios = axios;

// Setup CSRF token mock
Object.defineProperty(document, 'querySelector', {
  writable: true,
  value: vi.fn().mockReturnValue({
    getAttribute: vi.fn().mockReturnValue('mock-csrf-token')
  }),
});