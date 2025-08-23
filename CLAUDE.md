# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Renote is a Laravel + React application for note-taking with user authentication. The application allows users to create, view, and delete personal notes. This demonstrates migration from monolithic Laravel + Livewire to Laravel + React with proper MVC + Repository backend and Zustand frontend state management.

## Development Commands

### Start Development Environment
```bash
composer dev
```
This runs the Laravel server, queue worker, and Vite dev server concurrently.

### Frontend Development
```bash
npm run dev     # Start Vite development server
npm run build   # Build for production
```

### Backend Development
```bash
php artisan serve              # Start Laravel development server
php artisan queue:listen       # Start queue worker
php artisan migrate           # Run database migrations
php artisan test             # Run tests with output formatting
```

### Testing
```bash
# Backend Tests
composer test   # Run full test suite (clears config first)
./vendor/bin/pest # Run tests directly with Pest
php artisan test --filter=Notes # Run specific Notes tests

# Frontend Tests  
npm test        # Run frontend tests with Vitest
npm run test:ui # Run tests with UI interface
```

### Code Quality
```bash
./vendor/bin/pint   # Laravel Pint for code formatting
```

## Architecture

### Backend (Laravel MVC + Repository Pattern)
- **Controllers**: `app/Http/Controllers/` - HTTP request handling only
- **Services**: `app/Services/` - Business logic layer (e.g., `NoteService`)
- **Repositories**: `app/Repositories/` - Data access abstraction layer
- **DTOs**: `app/DTOs/` - Data transfer objects for type-safe data handling
- **Form Requests**: `app/Http/Requests/` - Validation logic
- **Models**: `app/Models/` - Eloquent models (Note, User)
- **Database**: SQLite database at `database/database.sqlite`

### Frontend (React + Zustand)
- **Components**: `resources/js/components/` - React JSX components (e.g., `Notes.jsx`)
- **Stores**: `resources/js/stores/` - Zustand state management (e.g., `useNotesStore.js`)
- **Views**: `resources/views/` - Blade templates with Flux UI components
- **Assets**: `resources/js/app.jsx` and `resources/css/app.css` - Vite-bundled assets

### Key Technologies
- **Backend**: Laravel 12.x with PHP 8.2+, Pest for testing
- **Frontend**: React 18, Zustand for state management, Vitest for testing
- **UI**: Livewire Flux components, Tailwind CSS v4
- **Build**: Vite for asset bundling
- **Auth**: Laravel authentication (Livewire Volt for some routes)

### Database Schema
- **users**: Standard Laravel user authentication
- **notes**: User-owned notes with text content (`user_id`, `text`)

## Access & Development Setup

The application runs on `http://mvc-php-react.test` when using Laravel Herd. Ensure Herd is started and the project is linked properly.

## Testing Framework

### Backend Tests (Pest)
- **Feature Tests**: `tests/Feature/` - API integration tests with database
- **Unit Tests**: `tests/Unit/` - Service layer tests with mocked dependencies  
- Uses RefreshDatabase trait and factories for clean test state
- 12 passing tests covering authentication, CRUD operations, validation

### Frontend Tests (Vitest)
- **Component Tests**: `resources/js/tests/components/` - React component tests
- **Store Tests**: `resources/js/tests/stores/` - Zustand store unit tests
- Uses React Testing Library and jsdom environment
- Tests state management, user interactions, and API integration

## CI/CD Configuration

The project includes GitHub Actions workflows for automated testing and code quality:

### Dependencies & Build Process
- **Backend**: Requires PHP 8.4, Composer dependencies, uses in-memory SQLite database for tests
- **Frontend**: Requires Node.js 22
- **Important**: Uses `package-lock.json` for deterministic installs - do not delete this file as we are using `npm ci` in Ci/Cd.

### Database Configuration
- **Development**: Uses SQLite database at `database/database.sqlite`
- **CI/CD Testing**: Uses in-memory SQLite database (default PHP configuration)
- Tests automatically use `:memory:` database for faster execution and isolation
