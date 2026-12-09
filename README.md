<p align="center">
  <img src="client/public/readme-banner.png" alt="WorkNest Banner">
</p>

<h1 align="center">WorkNest</h1>

<p align="center">
A modern SaaS project management platform built with Laravel, React, PostgreSQL, Docker, and FrankenPHP.
</p>

<p align="center">
  Organize projects, manage tasks, collaborate through workspaces, and streamline team productivity with a clean and modern interface.
</p>

<p align="center">

![Laravel](https://img.shields.io/badge/Laravel-12-FF2D20?logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker&logoColor=white)
![FrankenPHP](https://img.shields.io/badge/FrankenPHP-Powered-6E4AFF)
![License](https://img.shields.io/badge/License-MIT-green)

</p>

---

# Live Demo

- **Frontend:** https://worknest-mu.vercel.app

- **Backend API:** https://worknest-production-93c1ff52.up.railway.app

- **Health Check:** https://worknest-production-93c1ff52.up.railway.app/api/health

- **Documentation:** See the `docs` directory for complete project documentation.

---

# Features

## Authentication

- User Registration
- Email Verification (OTP)
- Secure Login
- Logout
- Forgot Password
- Password Reset

---

## User Profile

- View Profile
- Update Profile

---

## Workspace Management

- Create Workspace
- Update Workspace
- Delete Workspace
- Personal Workspace
- Workspace Slugs

---

## Project Management

- Create Projects
- Update Projects
- Delete Projects
- Pagination

---

## Task Management

- Create Task Lists
- Edit Task Lists
- Delete Task Lists
- Create Tasks
- Edit Tasks
- Delete Tasks
- Drag and Drop Task Movement
- Task Priority
- Due Date Support

---

## Dashboard

- Workspace Overview
- Project Statistics
- Task Statistics

---

## Security

- Laravel Sanctum Authentication
- Request Validation
- Authorization Policies
- Secure Password Hashing
- Protected API Routes

---

# Screenshots

## Desktop

| Home                                      | Dashboard                                      |
| ----------------------------------------- | ---------------------------------------------- |
| ![](docs/screenshots/desktop/01-home.png) | ![](docs/screenshots/desktop/07-dashboard.png) |

| Workspace                                           | Project                                           |
| --------------------------------------------------- | ------------------------------------------------- |
| ![](docs/screenshots/desktop/08-workspace-list.png) | ![](docs/screenshots/desktop/11-project-list.png) |

| Task Board                                      | Task Modal                                      |
| ----------------------------------------------- | ----------------------------------------------- |
| ![](docs/screenshots/desktop/14-task-board.png) | ![](docs/screenshots/desktop/17-task-modal.png) |

---

## Mobile

| Home                                            | Dashboard                                            |
| ----------------------------------------------- | ---------------------------------------------------- |
| ![](docs/screenshots/mobile/01-home-mobile.png) | ![](docs/screenshots/mobile/07-dashboard-mobile.png) |

| Task Board                                            | Profile                                            |
| ----------------------------------------------------- | -------------------------------------------------- |
| ![](docs/screenshots/mobile/11-task-board-mobile.png) | ![](docs/screenshots/mobile/14-profile-mobile.png) |

> More desktop and mobile screenshots are available in the `docs/screenshots` directory.

---

# Technology Stack

## Frontend

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS 4

---

## Backend

- Laravel 12
- PHP
- Laravel Sanctum
- REST API

---

## Database

- PostgreSQL 17

---

## Development Environment

- Docker
- Docker Compose
- FrankenPHP
- WSL Ubuntu
- Git
- GitHub

---

# High-Level Architecture

```text
+----------------------+
|    React Frontend    |
|  (Vite + Tailwind)   |
+----------+-----------+
           |
           | REST API (JSON)
           |
+----------v-----------+
|   Laravel Backend    |
|   Business Logic     |
|   Authentication     |
|   Validation         |
+----------+-----------+
           |
           |
+----------v-----------+
|     PostgreSQL       |
|      Database        |
+----------------------+
```

---

# Project Structure

```text
WorkNest/
│
├── client/                 # React frontend
├── server/                 # Laravel backend
├── docs/                   # Project documentation
├── docker/                 # Docker configuration
├── .env.example            # Docker environment variables
├── docker-compose.yml
└── README.md
```

---

# Getting Started

## Prerequisites

Before running the project, ensure you have installed:

- Docker
- Docker Compose
- Git
- WSL 2 (Recommended for Windows)

---

## Clone the Repository

```bash
git clone https://github.com/mbasar-8/WorkNest.git

cd WorkNest
```

---

## Configure Environment Files

### Root Environment

```bash
cp .env.example .env
```

### Laravel Environment

```bash
cp server/.env.example server/.env
```

Update the required values inside `server/.env`:

- APP_KEY
- BREVO_API_KEY
- MAIL_FROM_ADDRESS

---

## Start Docker Containers

```bash
docker compose up -d
```

---

## Install Backend Dependencies

```bash
docker compose exec app composer install
```

---

## Generate Application Key

```bash
docker compose exec app php artisan key:generate
```

---

## Run Database Migrations

```bash
docker compose exec app php artisan migrate
```

---

## Install Frontend Dependencies

```bash
docker compose exec client npm install
```

---

## Start Development Server

```bash
docker compose up
```

---

# Local Development URLs

Frontend

```text
http://localhost:5173
```

Backend

```text
http://localhost:8000
```

API

```text
http://localhost:8000/api
```

---

# Environment Variables

The project requires two environment files.

## Root

```text
.env
```

Contains Docker configuration.

## Laravel

```text
server/.env
```

Contains application configuration including:

- Database
- Mail
- Brevo API
- OTP configuration
- Application settings

---

# API Overview

The backend exposes a RESTful API built with Laravel.

## Base URL

```text
/api
```

## Main Resources

- Authentication
- Profile
- Workspaces
- Projects
- Task Lists
- Tasks
- Dashboard

All protected endpoints require authentication using Laravel Sanctum.

---

# Project Documentation

Detailed project documentation is available in the `docs` directory.

| Document                            | Description                         |
| ----------------------------------- | ----------------------------------- |
| `01-project-vision.md`              | Project goals and vision            |
| `02-business-rules.md`              | Business rules                      |
| `03-functional-requirements.md`     | Functional requirements             |
| `04-non-functional-requirements.md` | Non-functional requirements         |
| `05-srs.md`                         | Software Requirements Specification |
| `06-erd.md`                         | Entity Relationship Diagram         |
| `07-api-specification.md`           | REST API specification              |
| `08-architecture.md`                | Software architecture               |
| `09-development-roadmap.md`         | Development roadmap                 |
| `10-deployment.md`                  | Deployment guide                    |

The `docs/screenshots` directory contains additional desktop and mobile screenshots demonstrating the application's interface and features.

---

# Development Workflow

The project follows a structured development workflow:

1. Plan
2. Design
3. Implement
4. Test
5. Document
6. Deploy

Version control follows meaningful Git commit messages and feature-based development.

---

# Deployment

## Frontend

Vercel

https://worknest-mu.vercel.app

## Backend

Railway

https://worknest-production-93c1ff52.up.railway.app

---

# Future Improvements

Planned features for future versions include:

- Workspace member management
- Role management
- Comments
- Activity logs
- Global search
- File attachments
- Notifications
- Calendar
- Time tracking
- AI-powered features
- Public API
- Mobile application

---

# Version

Current Release

```text
v1.0.0
```

---

# License

This project is licensed under the MIT License.

---

# Author

**Mominul Basar**

GitHub

https://github.com/mbasar-8

---

<p align="center">
Made with ❤️ using Laravel, React, PostgreSQL, Docker, and FrankenPHP.
</p>
