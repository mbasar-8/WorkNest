# Functional Requirements

## Purpose

This document defines the functional requirements for WorkNest Version 1. It describes the functionality the system provides from the user's perspective and establishes the expected behavior of each module.

---

# 1. Authentication Module

The system shall allow users to:

- Register with name, email, and password.
- Automatically receive a personal workspace after registration.
- Verify their email using a One-Time Password (OTP).
- Request a new verification code if the previous one expires.
- Log in using verified credentials.
- Log out securely.
- Request a password reset.
- Reset the password using OTP verification.
- Prevent unverified users from accessing protected resources.

---

# 2. User Profile Module

The system shall allow authenticated users to:

- View their profile information.
- Update profile information.
- View their personal workspace information.

---

# 3. Workspace Module

The system shall allow users to:

- Create workspaces.
- View all owned workspaces.
- View workspace details.
- Update workspace information.
- Delete owned workspaces.

The system shall:

- Automatically assign ownership to the creator.
- Generate a unique workspace slug.
- Prevent unauthorized access.

---

# 4. Project Module

The system shall allow users to:

- Create projects within a workspace.
- View all projects in a workspace.
- View project details.
- Update project information.
- Delete projects.

The system shall:

- Automatically generate default task lists for every new project.
- Associate each project with exactly one workspace.

---

# 5. Task List Module

The system shall allow users to:

- Create task lists.
- View all task lists within a project.
- Update task lists.
- Delete task lists.
- Reorder task lists.

---

# 6. Task Module

The system shall allow users to:

- Create tasks.
- View task details.
- Update tasks.
- Delete tasks.
- Move tasks between task lists using drag-and-drop.
- Automatically maintain task ordering.
- Assign task priority.
- Store optional task descriptions.

---

# 7. Dashboard Module

The dashboard shall provide authenticated users with:

- Workspace statistics.
- Project statistics.
- Task statistics.
- Recent project overview.

Dashboard information shall be generated dynamically from the database.

---

# 8. API Requirements

The backend shall provide:

- RESTful API endpoints.
- JSON request and response handling.
- Standard HTTP status codes.
- Consistent API response structures.
- Authentication using Laravel Sanctum.
- Request validation.
- Pagination where applicable.
- Slug-based resource access where appropriate.

---

# 9. User Interface Requirements

The frontend shall provide:

- Responsive layouts for desktop and mobile devices.
- Form validation and error feedback.
- Loading and empty states.
- Confirmation dialogs for destructive actions.
- Toast notifications for user feedback.
- Drag-and-drop task interaction.

---

# 10. General Functional Requirements

The system shall:

- Validate all user input.
- Prevent unauthorized access.
- Handle exceptions gracefully.
- Maintain database integrity.
- Enforce parent-child resource relationships.
- Return consistent API responses.
- Support scalable modular architecture.
- Maintain a clean separation between frontend and backend.
