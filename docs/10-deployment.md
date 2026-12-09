# Deployment

## Purpose

This document describes the deployment architecture, production environment, deployment workflow, and verification process for **WorkNest Version 1.0.0**.

The goal is to ensure a secure, reliable, and repeatable deployment process while providing a foundation for future infrastructure improvements.

---

# Deployment Overview

WorkNest follows a separated deployment architecture.

The frontend, backend, database, and email service are deployed independently while communicating securely over HTTPS.

This architecture simplifies maintenance, improves scalability, and aligns with modern SaaS deployment practices.

---

# Production Architecture

```text
                 Users
                   │
                   ▼
        Vercel (React Frontend)
                   │
          HTTPS / REST API
                   │
                   ▼
      Railway (Laravel Backend API)
                   │
          Laravel Sanctum
                   │
                   ▼
      PostgreSQL Production Database
                   │
                   ▼
          Brevo SMTP Service
```

---

# Production Services

| Component     | Platform   |
| ------------- | ---------- |
| Frontend      | Vercel     |
| Backend       | Railway    |
| Database      | PostgreSQL |
| Email Service | Brevo SMTP |

---

# Production URLs

## Frontend

Platform:

- Vercel

Application URL:

```text
https://worknest-mu.vercel.app
```

---

## Backend

Platform:

- Railway

Base API URL:

```text
https://worknest-production-93c1ff52.up.railway.app/api
```

---

# Technology Stack

## Frontend

- React 19
- Vite
- Tailwind CSS

---

## Backend

- Laravel 12
- PHP 8.2
- Laravel Sanctum
- FrankenPHP

---

## Database

- PostgreSQL 17

---

## Infrastructure

- Railway
- Vercel
- Brevo SMTP

---

# Environment Configuration

Application behavior is controlled using environment variables.

Sensitive configuration values are never committed to the repository.

Typical production configuration includes:

## Application

```env
APP_NAME=WorkNest
APP_ENV=production
APP_DEBUG=false
APP_URL=https://worknest-production-93c1ff52.up.railway.app
```

---

## Database

```env
DB_CONNECTION=pgsql
DB_HOST=<production-host>
DB_PORT=5432
DB_DATABASE=<database-name>
DB_USERNAME=<database-user>
DB_PASSWORD=<database-password>
```

---

## Mail

```env
MAIL_MAILER=brevo
MAIL_FROM_NAME=WorkNest
MAIL_FROM_ADDRESS=<verified-email>

BREVO_KEY=<brevo-api-key>
```

---

## Frontend

```env
VITE_API_URL=https://worknest-production-93c1ff52.up.railway.app/api
```

---

# Deployment Strategy

Version 1 uses independent deployment targets for the frontend and backend.

Advantages include:

- Independent deployments
- Faster frontend updates
- Backend scalability
- Easier maintenance
- Simplified production debugging
- Cloud-native deployment

---

# Deployment Workflow

The deployment process for WorkNest Version 1 follows a structured workflow to ensure consistency between development and production.

Typical release workflow:

1. Commit and push the latest source code to GitHub.
2. Deploy the Laravel backend to Railway.
3. Configure production environment variables.
4. Run database migrations.
5. Verify backend health and API endpoints.
6. Deploy the React frontend to Vercel.
7. Configure frontend environment variables.
8. Verify frontend and backend communication.
9. Test critical user workflows.
10. Publish the release.

---

# Backend Deployment

The Laravel backend is deployed on Railway.

Deployment tasks include:

- Configure application environment variables
- Generate the application key
- Configure PostgreSQL
- Configure Brevo SMTP
- Run database migrations
- Verify API availability

Backend verification:

- Health endpoint responds successfully
- Authentication endpoints function correctly
- Database connectivity is successful
- Email delivery is operational

---

# Frontend Deployment

The React application is deployed on Vercel.

Deployment tasks include:

- Configure frontend environment variables
- Build the production bundle
- Deploy static assets
- Verify API connectivity
- Verify client-side routing

Frontend verification:

- Application loads successfully
- Authentication workflow functions correctly
- API requests reach the backend
- Protected routes behave correctly
- Page refresh works correctly on deployed routes

---

# Production Verification

The following functionality should be verified after each deployment:

## Authentication

- User registration
- Email verification
- Login
- Logout
- Forgot password
- Password reset

---

## Application

- Dashboard
- Profile
- Workspace CRUD
- Project CRUD
- Task List CRUD
- Task CRUD
- Drag-and-drop task movement

---

## Infrastructure

- Database connectivity
- API responses
- SMTP email delivery
- Environment variables
- Health endpoint

---

# Security Checklist

Before each production release, verify:

- Debug mode is disabled
- Environment variables are configured securely
- HTTPS is enabled
- Laravel Sanctum authentication is functioning
- Authorization policies are enforced
- Passwords are securely hashed
- Sensitive credentials are not committed to the repository

---

# Performance Considerations

For production deployments:

- Optimize Composer autoload
- Cache configuration
- Cache routes where appropriate
- Optimize frontend production build
- Minimize unnecessary database queries
- Use pagination for large datasets

---

# Backup & Recovery

The deployment environment should support:

- PostgreSQL database backups
- Recovery from backup when required
- Safe database migration practices

Future versions may include automated backup scheduling.

---

# Monitoring

Production monitoring should include:

- Application availability
- API response time
- Database health
- Email delivery status
- Server logs
- Application errors

---

# Rollback Strategy

If a deployment introduces critical issues:

1. Restore the previous application version.
2. Restore the latest database backup if necessary.
3. Verify service availability.
4. Investigate logs.
5. Redeploy after resolving the issue.

---

# Future Infrastructure Improvements

The current deployment architecture provides a strong foundation for future enhancements.

Potential improvements include:

- CI/CD pipelines
- Automated testing before deployment
- Automated deployment
- Docker image registry
- Zero-downtime deployment
- AWS infrastructure
- Kubernetes orchestration
- Load balancing
- CDN integration
- Centralized monitoring and logging

---

# Deployment Summary

WorkNest Version 1 uses a modern cloud deployment architecture with separate frontend and backend services.

The application is developed locally using Docker, FrankenPHP, and PostgreSQL, then deployed to Railway and Vercel for production. Email functionality is handled through Brevo SMTP.

This deployment strategy demonstrates production-oriented engineering practices while keeping the architecture flexible for future scaling, automation, and cloud-native infrastructure.
