# Laravel + Vue CRUD Application

A simple full-stack CRUD application built with Laravel and Vue 3.

## Features

- User authentication (Register/Login) using Laravel Sanctum
- Task management (Create, Read, Update, Delete)
- RESTful API
- Vue 3 SPA frontend
- Clean code structure with Controllers, Requests, and Resources

## Requirements

- PHP >= 8.2
- Composer
- Node.js and npm
- SQLite (or MySQL/PostgreSQL)

## Installation

1. Clone the repository
2. Install PHP dependencies:
   ```bash
   composer install
   ```

3. Install Node dependencies:
   ```bash
   npm install
   ```

4. Copy environment file:
   ```bash
   cp .env.example .env
   ```

5. Generate application key:
   ```bash
   php artisan key:generate
   ```

6. Run migrations:
   ```bash
   php artisan migrate
   ```

7. Build frontend assets:
   ```bash
   npm run build
   ```

## Development

Run Laravel server:
```bash
php artisan serve
```

Run Vite dev server (in another terminal):
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user (requires auth)
- `GET /api/user` - Get current user (requires auth)

### Tasks (requires authentication)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get single task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

## Project Structure

```
app/
├── Http/
│   ├── Controllers/
│   │   └── Api/
│   │       ├── AuthController.php
│   │       └── TaskController.php
│   ├── Requests/
│   │   ├── StoreTaskRequest.php
│   │   └── UpdateTaskRequest.php
│   └── Resources/
│       └── TaskResource.php
└── Models/
    └── Task.php

resources/
├── js/
│   ├── app.js
│   ├── App.vue
│   └── components/
│       ├── Login.vue
│       ├── Register.vue
│       └── Tasks.vue
└── views/
    └── app.blade.php
```
