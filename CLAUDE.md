# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Renote is a Laravel application for note-taking with user authentication. The application allows users to create, view, and delete personal notes. This is a monolithic architecture using Laravel with Livewire for reactive components and Tailwind CSS for styling.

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
composer test   # Run full test suite (clears config first)
./vendor/bin/pest # Run tests directly with Pest
```

### Code Quality
```bash
./vendor/bin/pint   # Laravel Pint for code formatting
```

## Architecture

### Backend (Laravel)
- **Models**: `app/Models/` - Eloquent models (Note, User)
- **Livewire Components**: `app/Livewire/` - Interactive components (Notes management)
- **Controllers**: `app/Http/Controllers/` - Traditional controllers and auth controllers
- **Routes**: `routes/web.php` - Web routes using Livewire Volt for some endpoints
- **Database**: SQLite database at `database/database.sqlite`

### Frontend
- **Views**: `resources/views/` - Blade templates with Flux UI components
- **Livewire Views**: `resources/views/livewire/` - Component templates
- **Assets**: `resources/js/app.js` and `resources/css/app.css` - Vite-bundled assets
- **Styling**: Tailwind CSS v4 with Vite integration

### Key Technologies
- Laravel 12.x with PHP 8.2+
- Livewire for reactive components
- Livewire Flux for UI components
- Livewire Volt for file-based routing
- Tailwind CSS v4
- Vite for asset bundling
- Pest for testing

### Database Schema
- **users**: Standard Laravel user authentication
- **notes**: User-owned notes with text content (`user_id`, `text`)

## Access & Development Setup

The application runs on `http://mvc-php-react.test` when using Laravel Herd. Ensure Herd is started and the project is linked properly.

## Testing Framework

Tests use Pest (PHP testing framework) with Laravel integration. Test files are in `tests/Feature/` and `tests/Unit/`. The application includes authentication tests and basic feature tests.