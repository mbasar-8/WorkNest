# Architecture

## Purpose

This document defines the overall software architecture, project structure, and development conventions for WorkNest Version 1.

---

# High-Level Architecture

WorkNest follows a client-server architecture.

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

# Technology Stack

## Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS

---

## Backend

- Laravel
- PHP
- Laravel Sanctum
- REST API

---

## Database

- PostgreSQL

---

## Development

- Docker
- FrankenPHP
- WSL Ubuntu
- Git
- GitHub

---

# Project Structure

```text
WorkNest/
│
├── client/
│   ├── public/
│   ├── src/
│   │
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── router/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│
├── docker/
│
├── docs/
│
└── README.md
```

---

# Backend Architecture

Laravel will follow its standard structure with clear separation of responsibilities.

### Controllers

- Receive HTTP requests.
- Return API responses.
- Keep controllers lightweight.

---

### Form Requests

Responsible for:

- Validation
- Authorization

---

### Models

Responsible for:

- Database relationships
- Scopes
- Model behavior

---

### Policies

Responsible for:

- Authorization
- Permission checking

---

### Resources

Responsible for:

- API response transformation
- Consistent JSON structure

---

### Services

Responsible for:

- Business logic
- Reusable application workflows

---

# Frontend Architecture

The React application will follow a feature-oriented component structure.

### Pages

Represent complete screens.

Examples:

- Login
- Register
- Dashboard
- Workspace
- Project

---

### Components

Reusable UI components.

Examples:

- Button
- Modal
- Sidebar
- Navbar
- Card
- Input

---

### Layouts

Shared page layouts.

Examples:

- Auth Layout
- Dashboard Layout

---

### Contexts

Global application state.

Examples:

- Authentication
- Workspace
- Theme (future)

---

### Services

Responsible for API communication.

Examples:

- authService
- workspaceService
- projectService

---

### API

Contains:

- Axios instance
- Request interceptors
- Response interceptors

---

# API Architecture

Communication between frontend and backend uses:

- REST API
- JSON
- HTTPS (production)
- Laravel Sanctum authentication

---

# Authentication Flow

```text
User
   │
   ▼
React Login Page
   │
   ▼
Laravel API
   │
   ▼
Sanctum Authentication
   │
   ▼
Authenticated User
```

---

# Database Layer

Laravel Eloquent ORM manages:

- Relationships
- Queries
- Data integrity

Business logic should not be written directly in migrations or controllers.

---

# Development Principles

- Single Responsibility Principle (SRP)
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple)
- RESTful API Design
- Clean Code
- Modular Development

---

# Error Handling

The application should:

- Return consistent JSON error responses.
- Log unexpected exceptions.
- Display user-friendly frontend messages.

---

# Security

The architecture includes:

- Authentication
- Authorization
- Request Validation
- CSRF Protection (where applicable)
- Password Hashing
- Route Protection

---

# Scalability

The architecture is designed to support future additions including:

- Notifications
- File Storage
- Real-time Collaboration
- AI Features
- Mobile Applications
- Public API
- Billing

without requiring major architectural changes.

# Architecture

## Purpose

This document describes the overall software architecture, project structure, and engineering decisions used in **WorkNest Version 1.0.0**. It serves as the primary technical reference for development, deployment, maintenance, and future system evolution.

---

# Architecture Overview

WorkNest follows a modern client-server architecture with a clear separation between the frontend, backend, and database.

The frontend is responsible for user interaction and communicates exclusively with the backend through a RESTful API. Business logic resides within the Laravel application, while PostgreSQL provides persistent data storage.

The development environment is fully containerized using Docker and FrankenPHP, providing a consistent experience across different operating systems and development machines.

---

# High-Level Architecture

```text
+-----------------------------------------------------------+
|                    React Frontend                         |
|         React 19 • Vite • Tailwind CSS • Axios            |
+---------------------------+-------------------------------+
                            |
                            | HTTPS / REST API (JSON)
                            |
+---------------------------v-------------------------------+
|                  Laravel Backend API                      |
|                                                           |
|  Controllers → Form Requests → Services → Resources       |
|                    │                                     |
|                 Policies                                 |
|                    │                                     |
|                 Eloquent ORM                             |
+---------------------------+-------------------------------+
                            |
                            |
+---------------------------v-------------------------------+
|                 PostgreSQL Database                       |
+-----------------------------------------------------------+
```

---

# Technology Stack

## Frontend

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS
- React Hook Form
- Zod
- React Hot Toast
- DnD Kit
- Lucide React

---

## Backend

- Laravel 12
- PHP 8.2
- Laravel Sanctum
- RESTful API
- Laravel Eloquent ORM
- Laravel API Resources
- Laravel Form Requests
- Laravel Policies

---

## Database

- PostgreSQL 17

---

## Development

- Docker
- Docker Compose
- FrankenPHP
- WSL Ubuntu
- Git
- GitHub
- Postman

---

## Deployment

- Railway (Backend)
- Vercel (Frontend)
- Brevo SMTP (Email Delivery)

---

# Architectural Principles

The WorkNest architecture is based on modern software engineering practices.

Core principles include:

- Separation of Concerns
- Single Responsibility Principle (SRP)
- RESTful API Design
- Modular Development
- Reusable Components
- Service-Oriented Business Logic
- Consistent API Responses
- Secure Authentication and Authorization
- Scalability
- Maintainability

---

# Project Structure

```text
WorkNest/
│
├── client/                         # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/                         # Laravel Backend
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── routes/
│   ├── storage/
│   ├── tests/
│   └── composer.json
│
├── docker/
│
├── docs/
│
├── docker-compose.yml
│
├── README.md
│
└── CHANGELOG.md
```

---

# Backend Architecture

The backend follows Laravel's recommended application structure while keeping responsibilities separated into dedicated layers.

This approach improves maintainability, readability, testability, and future scalability.

---

## Controllers

Controllers are responsible for:

- Receiving HTTP requests
- Calling the appropriate service class
- Returning JSON responses
- Remaining thin by avoiding business logic

---

## Form Requests

Form Request classes are responsible for:

- Input validation
- Request authorization
- Centralized validation rules

---

## Services

Service classes contain the application's business logic.

Responsibilities include:

- Data processing
- Business rules
- Resource creation
- Update workflows
- Delete operations
- Reusable application logic

Keeping business logic inside service classes prevents controller bloat and improves maintainability.

---

## Models

Eloquent models are responsible for:

- Database interaction
- Relationships
- Query scopes
- Attribute casting
- Model behavior

Business logic is intentionally kept outside the models whenever possible.

---

## Policies

Policies enforce authorization throughout the application.

Responsibilities include:

- Resource ownership validation
- Permission checks
- Workspace access control
- Secure resource authorization

---

## API Resources

Laravel API Resources provide a consistent response structure.

Responsibilities include:

- Resource transformation
- Response formatting
- Consistent JSON serialization
- Clean separation between database models and API responses

---

# Frontend Architecture

The frontend is built using **React 19** with **Vite** and follows a component-based architecture. The application is organized to maximize code reuse, maintainability, and scalability.

---

## Pages

Pages represent complete application screens.

Examples include:

- Home
- Login
- Register
- Verify Email
- Forgot Password
- Reset Password
- Dashboard
- Workspace
- Project
- Task List
- Profile
- Not Found

---

## Components

Reusable UI components are shared across the application.

Examples include:

- Buttons
- Forms
- Cards
- Modals
- Sidebar
- Topbar
- Delete Dialogs
- Task Cards

---

## Layouts

Layouts provide a consistent page structure.

Current layouts include:

- Auth Layout
- Dashboard Layout

---

## Contexts

React Context is used for global application state.

Current implementation:

- Authentication Context

Future versions may introduce additional contexts for notifications, theme management, or other shared application state.

---

## Services

Service modules centralize communication with the backend API.

Responsibilities include:

- API requests
- Response handling
- Error handling
- Resource-specific operations

This keeps page components focused on user interface logic.

---

## API Layer

The frontend communicates with the backend through a centralized Axios instance.

Features include:

- Shared API configuration
- Automatic authentication headers
- Consistent request handling
- Automatic handling of unauthorized responses

---

# API Architecture

Communication between the frontend and backend follows RESTful principles.

Key characteristics include:

- Stateless communication
- JSON request and response bodies
- Resource-oriented endpoints
- Standard HTTP methods
- Consistent response structure
- Pagination support
- Laravel Sanctum authentication

---

# Authentication Flow

```text
User
   │
   ▼
React Frontend
   │
   ▼
Laravel REST API
   │
   ▼
Laravel Sanctum
   │
   ▼
PostgreSQL
   │
   ▼
JSON Response
   │
   ▼
React User Interface
```

Authentication follows an email verification workflow using One-Time Passwords (OTP). After successful login, a Sanctum access token is used to authorize subsequent API requests.

---

# Database Layer

WorkNest uses **PostgreSQL 17** as its primary relational database.

Laravel Eloquent ORM manages:

- Entity relationships
- Query building
- Data persistence
- Model interactions

Business logic is encapsulated within dedicated service classes, while models remain focused on data access and relationships.

---

# Error Handling

The application follows a consistent error handling strategy.

The backend:

- Validates incoming requests
- Returns standardized JSON responses
- Uses appropriate HTTP status codes
- Logs unexpected exceptions

The frontend:

- Displays user-friendly error messages
- Handles validation errors gracefully
- Redirects unauthenticated users when necessary

---

# Security

Security is integrated throughout the application architecture.

Key security measures include:

- Laravel Sanctum authentication
- Route protection using middleware
- Authorization through Policies
- Form Request validation
- Password hashing
- Email verification using OTP
- Environment-based configuration using `.env`
- Secure separation of frontend and backend

---

# Deployment Architecture

Version 1 uses separate deployment targets for the frontend and backend.

| Component     | Platform   |
| ------------- | ---------- |
| Frontend      | Vercel     |
| Backend       | Railway    |
| Database      | PostgreSQL |
| Email Service | Brevo SMTP |

The local development environment uses Docker Compose with FrankenPHP and PostgreSQL, closely matching the production architecture.

---

# Development Workflow

The project follows a production-oriented development workflow.

Typical workflow:

1. Design the feature.
2. Implement backend functionality.
3. Test API endpoints.
4. Integrate the frontend.
5. Verify the complete workflow.
6. Commit changes using Git.
7. Push changes to GitHub.
8. Deploy to Railway and Vercel.

This workflow ensures stable feature development and simplifies future maintenance.

---

# Scalability

The architecture has been designed to support future expansion without requiring major structural changes.

Potential future enhancements include:

- Real-time collaboration
- File attachments
- Labels
- Task comments
- Activity history
- Notifications
- Calendar
- Time tracking
- AI-powered assistance
- Public API
- Third-party integrations
- CI/CD pipelines
- Cloud deployment (AWS)
- Container orchestration (Kubernetes)

The modular architecture allows these capabilities to be introduced incrementally while preserving the existing codebase.

---

# Architecture Summary

WorkNest Version 1 demonstrates a production-oriented full-stack architecture by combining modern frontend technologies, a RESTful Laravel backend, containerized development, and cloud deployment.

The project emphasizes maintainability, security, scalability, and clean separation of responsibilities, providing a strong foundation for future feature development and infrastructure growth.
