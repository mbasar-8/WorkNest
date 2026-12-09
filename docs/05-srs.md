# Software Requirements Specification (SRS)

## Project

**WorkNest**

Version: 1.0.0

---

# 1. Introduction

## 1.1 Purpose

This Software Requirements Specification (SRS) defines the complete requirements for WorkNest Version 1. It serves as the primary reference for system design, implementation, testing, deployment, maintenance, and future enhancements.

---

## 1.2 Project Overview

WorkNest is a modern SaaS-inspired project management platform that enables users to organize work through workspaces, projects, task lists, and tasks.

The application follows a modular full-stack architecture with a Laravel REST API backend and a React frontend while emphasizing maintainability, documentation, scalability, and production-oriented development practices.

---

## 1.3 Intended Audience

This document is intended for:

- Software Developers
- Project Maintainers
- QA/Test Engineers
- Future Contributors
- Recruiters and Technical Reviewers

---

# 2. Project Scope

## Version 1 Includes

- User Authentication
- OTP Email Verification
- Password Reset
- User Profile Management
- Workspace Management
- Project Management
- Task List Management
- Task Management
- Drag-and-Drop Task Movement
- Dashboard
- Responsive User Interface
- RESTful API
- Production Deployment

## Planned for Future Versions

- Team Collaboration
- Workspace Invitations
- Member Management
- Role-Based Permissions
- Search
- Task Comments
- Activity Timeline
- File Attachments
- Notifications
- Calendar
- Time Tracking
- AI-Assisted Features
- Third-Party Integrations
- Public API
- Subscription and Billing
- Native Mobile Application

---

# 3. Product Perspective

WorkNest is developed as a standalone full-stack application following a modular architecture.

Major system components include:

- React Frontend
- Laravel REST API
- PostgreSQL Database
- Docker-Based Development Environment
- Railway Deployment
- Vercel Deployment

The architecture is designed to support future scalability without significant structural changes.

---

# 4. User Model

Version 1 supports a single authenticated user model.

Users can:

- Register and verify their account.
- Manage their own profile.
- Own multiple workspaces.
- Create and manage projects.
- Organize tasks within task lists.

Future versions will introduce collaborative workspaces with multiple user roles and permissions.

---

# 5. Functional Requirements

## Authentication

- User Registration
- OTP Email Verification
- Login
- Logout
- Forgot Password
- Password Reset

---

## User Profile

- View Profile
- Update Profile

---

## Workspace

- Create Workspace
- View Workspace
- Update Workspace
- Delete Workspace

---

## Projects

- Create Projects
- View Projects
- Update Projects
- Delete Projects

---

## Task Lists

- Create Task Lists
- Update Task Lists
- Delete Task Lists
- Reorder Task Lists

---

## Tasks

- Create Tasks
- Update Tasks
- Delete Tasks
- Drag-and-Drop Task Movement
- Priority Management
- Task Descriptions

---

## Dashboard

- Workspace Statistics
- Project Statistics
- Task Statistics

---

## API

- RESTful Endpoints
- JSON Responses
- Laravel Sanctum Authentication
- Request Validation
- Pagination
- Standard HTTP Status Codes
- Consistent API Response Structure

---

# 6. Business Rules

The application shall enforce:

- Unique email addresses.
- Email verification before login.
- One owner per workspace.
- Unique workspace slugs.
- One project belongs to one workspace.
- One task list belongs to one project.
- One task belongs to one task list.
- Workspace deletion removes dependent resources.
- Users may access only their own resources.

---

# 7. Non-Functional Requirements

The application emphasizes:

- Performance
- Security
- Reliability
- Scalability
- Maintainability
- Responsive Design
- Modular Architecture
- RESTful API Design
- Containerized Development
- Documentation-Driven Development

---

# 8. Technology Stack

## Backend

- Laravel 12
- PHP 8.2
- PostgreSQL 17
- Laravel Sanctum
- RESTful API
- Brevo API
- FrankenPHP

---

## Frontend

- React 19
- Vite
- React Router
- Axios
- Tailwind CSS 4
- React Hook Form
- Zod
- dnd-kit
- Lucide React
- React Hot Toast

---

## Development & Deployment

- Docker
- Docker Compose
- Git
- GitHub
- Linux (WSL Ubuntu)
- Railway
- Vercel
- Postman

---

# 9. Assumptions

- Users have internet access.
- Email delivery service is available.
- PostgreSQL is operational.
- Docker is available for local development.
- Supported browsers are used.

---

# 10. Constraints

Version 1 intentionally excludes:

- Team Collaboration
- Workspace Invitations
- Member Management
- Role-Based Permissions
- Search
- Task Comments
- Activity Timeline
- File Attachments
- Notifications
- Calendar
- Time Tracking
- AI-Assisted Features
- Public API
- Subscription and Billing
- Native Mobile Application

---

# 11. Success Criteria

Version 1 is considered successful when users can:

- Register and verify their account.
- Recover their account through password reset.
- Manage their profile.
- Create and manage workspaces.
- Organize projects.
- Manage task lists.
- Create, update, move, and delete tasks.
- Monitor project statistics through the dashboard.
- Use the application reliably on desktop and mobile devices.
- Deploy the application using the documented production workflow.

---

# 12. Supporting Documents

The following documents complement this specification:

- 01-project-vision.md
- 02-business-rules.md
- 03-functional-requirements.md
- 04-non-functional-requirements.md
- 06-erd.md
- 07-api-specification.md
- 08-architecture.md
- 09-development-roadmap.md
- 10-deployment.md
