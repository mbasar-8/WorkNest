# Business Rules

## Purpose

This document defines the core business rules that govern the behavior of WorkNest Version 1. These rules ensure consistent application behavior across the backend and frontend while serving as the foundation for implementation, testing, and future enhancements.

---

# User Rules

- A user must register using a unique email address.
- Email verification is required before accessing protected resources.
- Unverified users cannot log in.
- Passwords are securely hashed before storage.
- Users may update only their own profile information.
- Users may change their password through the password reset process.

---

# Authentication Rules

- Authentication is handled using Laravel Sanctum.
- Protected API endpoints require a valid authenticated session.
- Users can log out at any time.
- Email verification codes expire after the configured lifetime.
- Verification codes cannot be reused once successfully verified.
- Password reset requires a valid verification process.

---

# Workspace Rules

- Every user automatically receives a personal workspace during registration.
- A workspace has exactly one owner.
- A workspace cannot exist without an owner.
- Workspace names do not need to be globally unique.
- Every workspace has a unique slug.
- Workspace logos are not included in Version 1.
- Only the workspace owner can update or delete the workspace.
- Deleting a workspace permanently removes all associated projects, task lists, and tasks.

---

# Project Rules

- Every project belongs to exactly one workspace.
- A project cannot exist without a workspace.
- Every project has a unique slug.
- Projects inherit workspace ownership and access rules.
- Only the workspace owner can create, update, or delete projects.
- Creating a project automatically generates the default task lists:
    - Todo
    - In Progress
    - Review
    - Done

---

# Task List Rules

- Every task list belongs to one project.
- Task lists cannot exist without a project.
- Task lists can be created, updated, reordered, and deleted.
- Display order is maintained by the application.
- Deleting a task list permanently removes its tasks.

---

# Task Rules

- Every task belongs to one task list.
- Tasks cannot exist without a task list.
- Tasks may include:
    - Title
    - Description
    - Priority
- Tasks can be moved between task lists using drag-and-drop.
- Task order is maintained automatically.
- Deleting a task permanently removes it.

---

# Dashboard Rules

- Dashboard information is available only to authenticated users.
- Dashboard statistics reflect the authenticated user's accessible workspaces and projects.
- Dashboard data is generated dynamically from the database.

---

# Data Integrity Rules

- Parent-child relationships are enforced throughout the system.
- Resources cannot exist without their parent resource.
- Deleting a parent resource removes its dependent records.
- API validation is enforced before database operations.
- Database constraints help maintain referential integrity.

---

# Security Rules

- Authentication is required for all protected resources.
- Authorization is enforced for every protected request.
- Users may access only resources they own.
- Sensitive operations require authenticated users.
- Input validation is performed on all API requests.
- API responses follow a consistent response structure.

---

# Version 1 Limitations

The following features are intentionally excluded from Version 1 and are planned for future releases:

- Team collaboration
- Workspace invitations
- Member management
- Role-based permissions
- Search
- Task assignments
- Due dates
- Task comments
- Activity timeline
- Project archiving
- File attachments
- Notifications
- Calendar
- Time tracking
- AI-assisted features
- Public API
- Subscription and billing
- Native mobile application
