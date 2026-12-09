# API Specification

## Purpose

This document defines the REST API specification for **WorkNest Version 1.0.0**. It serves as the official API contract between the Laravel backend and the React frontend while providing a reference for development, testing, deployment, and future maintenance.

---

# API Overview

The WorkNest backend follows RESTful principles and exposes JSON-based endpoints for authentication, workspace management, project management, task organization, and dashboard statistics.

The API is designed with:

- Resource-oriented endpoints
- Consistent response structure
- Stateless communication
- Laravel Sanctum authentication
- Request validation
- Authorization policies
- Predictable HTTP status codes

---

# Base URL

All endpoints are relative to:

```text
/api
```

Example:

```text
/api/auth/login
```

---

# Content Type

All requests and responses use JSON.

### Request Header

```http
Content-Type: application/json
Accept: application/json
```

Protected endpoints also require authentication.

```http
Authorization: Bearer {token}
```

---

# Authentication

Authentication is implemented using **Laravel Sanctum**.

The authentication flow includes:

- User registration
- Email verification using OTP
- Login
- Logout
- Password reset using OTP

Only users with verified email addresses may access protected resources.

# Authentication Flow

```text
Register
    │
    ▼
Receive Email OTP
    │
    ▼
Verify Email
    │
    ▼
Login
    │
    ▼
Receive Sanctum Token
    │
    ▼
Access Protected APIs
```

---

# Response Format

All API responses follow a consistent JSON structure.

## Success Response

```json
{
    "success": true,
    "message": "Operation completed successfully.",
    "data": {}
}
```

---

## Success Response (Collection)

```json
{
    "success": true,
    "message": "Resources retrieved successfully.",
    "data": []
}
```

---

## Paginated Response

```json
{
    "success": true,
    "message": "Resources retrieved successfully.",
    "data": [],
    "meta": {
        "current_page": 1,
        "last_page": 5,
        "per_page": 10,
        "total": 48
    }
}
```

---

## Validation Error

```json
{
    "success": false,
    "message": "Validation failed.",
    "errors": {
        "field": ["The field is required."]
    }
}
```

---

## Unauthorized

```json
{
    "success": false,
    "message": "Unauthenticated."
}
```

---

## Forbidden

```json
{
    "success": false,
    "message": "This action is unauthorized."
}
```

---

## Not Found

```json
{
    "success": false,
    "message": "Resource not found."
}
```

---

## Internal Server Error

```json
{
    "success": false,
    "message": "Internal server error."
}
```

---

# Health Endpoint

The health endpoint is intended for deployment verification and uptime monitoring.

| Method | Endpoint  | Authentication | Description                    |
| ------ | --------- | -------------- | ------------------------------ |
| GET    | `/health` | No             | Verify that the API is running |

---

# Public Endpoints

The following endpoints are accessible without authentication.

## Authentication

| Method | Endpoint                 | Description                   |
| ------ | ------------------------ | ----------------------------- |
| POST   | `/auth/register`         | Register a new user           |
| POST   | `/auth/login`            | Authenticate a verified user  |
| POST   | `/auth/verify-email`     | Verify email using OTP        |
| POST   | `/auth/resend-email-otp` | Resend email verification OTP |
| POST   | `/auth/forgot-password`  | Request a password reset OTP  |
| POST   | `/auth/reset-password`   | Reset password using OTP      |

---

# Protected Endpoints

All remaining endpoints require a valid Sanctum authentication token.

Authentication is enforced using the `auth:sanctum` middleware.

---

# Authentication Endpoint Details

## Register

Creates a new user account and automatically creates a personal workspace.

| Method | Endpoint         |
| ------ | ---------------- |
| POST   | `/auth/register` |

---

## Verify Email

Verifies a user's email address using the OTP sent during registration.

| Method | Endpoint             |
| ------ | -------------------- |
| POST   | `/auth/verify-email` |

---

## Resend Email OTP

Generates and sends a new email verification OTP.

| Method | Endpoint                 |
| ------ | ------------------------ |
| POST   | `/auth/resend-email-otp` |

---

## Login

Authenticates a verified user and returns a Sanctum access token.

| Method | Endpoint      |
| ------ | ------------- |
| POST   | `/auth/login` |

---

## Logout

Invalidates the authenticated user's current access token.

| Method | Endpoint       |
| ------ | -------------- |
| POST   | `/auth/logout` |

Authentication Required: **Yes**

---

## Forgot Password

Generates a password reset OTP.

| Method | Endpoint                |
| ------ | ----------------------- |
| POST   | `/auth/forgot-password` |

---

## Reset Password

Allows a user to set a new password after successful OTP verification.

| Method | Endpoint               |
| ------ | ---------------------- |
| POST   | `/auth/reset-password` |

---

# Profile API

Profile endpoints allow authenticated users to view and update their personal information.

---

## Retrieve Profile

Returns the authenticated user's profile.

| Method | Endpoint   |
| ------ | ---------- |
| GET    | `/profile` |

Authentication Required: **Yes**

---

## Update Profile

Updates the authenticated user's profile information.

| Method | Endpoint   |
| ------ | ---------- |
| PUT    | `/profile` |

Authentication Required: **Yes**

---

# Workspace API

Workspace endpoints manage the top-level organizational structure of WorkNest.

Each workspace is owned by a single authenticated user.

---

## List Workspaces

Returns all workspaces owned by the authenticated user.

| Method | Endpoint      |
| ------ | ------------- |
| GET    | `/workspaces` |

Authentication Required: **Yes**

Supports pagination.

---

## Create Workspace

Creates a new workspace.

| Method | Endpoint      |
| ------ | ------------- |
| POST   | `/workspaces` |

Authentication Required: **Yes**

---

## Retrieve Workspace

Returns details for a specific workspace.

| Method | Endpoint                  |
| ------ | ------------------------- |
| GET    | `/workspaces/{workspace}` |

Authentication Required: **Yes**

---

## Update Workspace

Updates an existing workspace.

| Method | Endpoint                  |
| ------ | ------------------------- |
| PUT    | `/workspaces/{workspace}` |

Authentication Required: **Yes**

---

## Delete Workspace

Permanently deletes a workspace and its dependent resources.

| Method | Endpoint                  |
| ------ | ------------------------- |
| DELETE | `/workspaces/{workspace}` |

Authentication Required: **Yes**

---

# Project API

Projects belong to a workspace.

All project endpoints are nested under their parent workspace.

---

## List Projects

Returns all projects belonging to a workspace.

| Method | Endpoint                           |
| ------ | ---------------------------------- |
| GET    | `/workspaces/{workspace}/projects` |

Authentication Required: **Yes**

Supports pagination.

---

## Create Project

Creates a new project within a workspace.

The system automatically creates the default task lists:

- Todo
- In Progress
- Review
- Done

| Method | Endpoint                           |
| ------ | ---------------------------------- |
| POST   | `/workspaces/{workspace}/projects` |

Authentication Required: **Yes**

---

## Retrieve Project

Returns details for a specific project.

| Method | Endpoint                                     |
| ------ | -------------------------------------------- |
| GET    | `/workspaces/{workspace}/projects/{project}` |

Authentication Required: **Yes**

---

## Update Project

Updates an existing project.

| Method | Endpoint                                     |
| ------ | -------------------------------------------- |
| PUT    | `/workspaces/{workspace}/projects/{project}` |

Authentication Required: **Yes**

---

## Delete Project

Deletes a project.

| Method | Endpoint                                     |
| ------ | -------------------------------------------- |
| DELETE | `/workspaces/{workspace}/projects/{project}` |

Authentication Required: **Yes**

---

# Task List API

Task Lists organize tasks within a project.

Each task list belongs to exactly one project.

---

## List Task Lists

Returns all task lists belonging to a project.

| Method | Endpoint                                                |
| ------ | ------------------------------------------------------- |
| GET    | `/workspaces/{workspace}/projects/{project}/task-lists` |

Authentication Required: **Yes**

---

## Create Task List

Creates a new task list within a project.

| Method | Endpoint                                                |
| ------ | ------------------------------------------------------- |
| POST   | `/workspaces/{workspace}/projects/{project}/task-lists` |

Authentication Required: **Yes**

---

## Retrieve Task List

Returns details for a specific task list.

| Method | Endpoint                                                           |
| ------ | ------------------------------------------------------------------ |
| GET    | `/workspaces/{workspace}/projects/{project}/task-lists/{taskList}` |

Authentication Required: **Yes**

---

## Update Task List

Updates an existing task list.

| Method | Endpoint                                                           |
| ------ | ------------------------------------------------------------------ |
| PUT    | `/workspaces/{workspace}/projects/{project}/task-lists/{taskList}` |

Authentication Required: **Yes**

---

## Delete Task List

Deletes a task list and all tasks contained within it.

| Method | Endpoint                                                           |
| ------ | ------------------------------------------------------------------ |
| DELETE | `/workspaces/{workspace}/projects/{project}/task-lists/{taskList}` |

Authentication Required: **Yes**

---

# Task API

Tasks represent individual work items.

Each task belongs to one task list.

---

## List Tasks

Returns all tasks belonging to a task list.

| Method | Endpoint                       |
| ------ | ------------------------------ |
| GET    | `/task-lists/{taskList}/tasks` |

Authentication Required: **Yes**

Supports pagination.

---

## Create Task

Creates a new task.

| Method | Endpoint                       |
| ------ | ------------------------------ |
| POST   | `/task-lists/{taskList}/tasks` |

Authentication Required: **Yes**

---

## Retrieve Task

Returns details for a specific task.

| Method | Endpoint        |
| ------ | --------------- |
| GET    | `/tasks/{task}` |

Authentication Required: **Yes**

---

## Update Task

Updates an existing task.

| Method | Endpoint        |
| ------ | --------------- |
| PUT    | `/tasks/{task}` |

Authentication Required: **Yes**

---

## Delete Task

Deletes a task.

| Method | Endpoint        |
| ------ | --------------- |
| DELETE | `/tasks/{task}` |

Authentication Required: **Yes**

---

## Move Task

Moves a task to another task list or changes its position within the current task list.

| Method | Endpoint             |
| ------ | -------------------- |
| PATCH  | `/tasks/{task}/move` |

Authentication Required: **Yes**

---

# Dashboard API

The dashboard provides a summary of the authenticated user's project management activities.

---

## Retrieve Dashboard

Returns dashboard statistics for the authenticated user.

The dashboard response includes summary statistics such as:

- Total workspaces
- Total projects
- Total task lists
- Total tasks

| Method | Endpoint     |
| ------ | ------------ |
| GET    | `/dashboard` |

Authentication Required: **Yes**

---

# Pagination

Collection endpoints return paginated responses when applicable.

Pagination metadata follows the structure below.

```json
{
    "meta": {
        "current_page": 1,
        "last_page": 5,
        "per_page": 10,
        "total": 42
    }
}
```

The `per_page` query parameter may be supplied to control page size.

Example:

```text
GET /workspaces/{workspace}/projects?per_page=20
```

The `per_page` query parameter accepts values between **1** and **100**. The default value is **10**.

---

# HTTP Status Codes

| Code | Description                    |
| ---- | ------------------------------ |
| 200  | Request completed successfully |
| 201  | Resource created successfully  |
| 400  | Bad request                    |
| 401  | Unauthenticated                |
| 403  | Forbidden                      |
| 404  | Resource not found             |
| 422  | Validation failed              |
| 500  | Internal server error          |

---

# Authorization

WorkNest secures protected resources using **Laravel Sanctum** authentication and Laravel Authorization Policies.

The API enforces the following rules:

- Authentication is required for all protected endpoints.
- Users can access only their own resources.
- Workspace ownership and membership are validated before granting access.
- Nested resources must belong to their parent resources.
- Unauthorized requests return appropriate HTTP status codes.

---

# Resource Hierarchy

The API follows a hierarchical resource structure.

```text
Workspace
└── Project
    └── Task List
        └── Task
```

This hierarchy ensures that every resource belongs to its parent entity and helps maintain data integrity throughout the application.

---

# API Design Principles

The WorkNest API follows modern RESTful design practices.

Key principles include:

- Resource-oriented endpoint design
- Stateless communication
- Consistent JSON response format
- Laravel Form Request validation
- Authorization using Policies
- Token-based authentication with Laravel Sanctum
- Proper use of HTTP status codes
- Consistent pagination
- Predictable endpoint naming
- Nested resource organization
- Separation of business logic through Service classes
- API Resources for response transformation

---

# Error Handling

Validation and application errors return structured JSON responses.

Typical error categories include:

- Validation errors
- Authentication failures
- Authorization failures
- Missing resources
- Unexpected server errors

Clients should rely on both the HTTP status code and the response body when handling errors.

---

# Versioning

Current API version:

```text
/api
```

Future releases may introduce explicit versioning.

Example:

```text
/api/v2
```

This approach allows new functionality to be introduced without breaking existing integrations.

---

# Future API Expansion

The current API is intentionally focused on the Version 1 feature set.

Future releases may expand the API with support for:

- Real-time collaboration
- File attachments
- Labels
- Task comments
- Activity history
- Notifications
- Calendar
- Time tracking
- AI-powered features
- Public API
- Third-party integrations
- Mobile application

The current RESTful architecture has been designed to support these enhancements while maintaining backward compatibility whenever possible.

---

# Notes

- All requests and responses use JSON.
- Protected endpoints require a valid Sanctum access token.
- API responses follow a consistent structure using `success`, `message`, and `data`.
- Collection endpoints include pagination metadata where applicable.
- Business logic is implemented through dedicated Service classes.
- Response transformation is handled using Laravel API Resources.
- Request validation is performed using Form Request classes.
- This document reflects the implementation of **WorkNest Version 1.0.0**.

---

# Revision History

| Version | Date            | Description                                                       |
| ------- | --------------- | ----------------------------------------------------------------- |
| 1.0.0   | Initial Release | Initial production-ready API specification for WorkNest Version 1 |
