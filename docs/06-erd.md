# Entity Relationship Diagram (ERD)

## Purpose

This document defines the database entities and relationships for WorkNest Version 1. It serves as the primary reference for database design, backend development, and future schema evolution.

---

# Database Overview

WorkNest follows a relational database design centered around **workspaces**.

Every project belongs to a workspace, every task list belongs to a project, and every task belongs to a task list. User authentication data is separated from profile information to promote maintainability and future extensibility.

---

# Entities

## Users

Represents registered application users.

### Primary Fields

- id
- name
- email
- password
- email_verified_at
- created_at
- updated_at

### Relationships

- One User has one Profile.
- One User owns many Workspaces.

---

## Profiles

Stores additional user information.

### Primary Fields

- id
- user_id
- avatar
- phone
- bio
- timezone
- created_at
- updated_at

### Relationships

- One Profile belongs to one User.
- One User has one Profile.

---

## Workspaces

Represents logical containers for organizing projects.

### Primary Fields

- id
- owner_id
- name
- slug
- description
- created_at
- updated_at

### Relationships

- One User owns many Workspaces.
- One Workspace belongs to one User.
- One Workspace has many Projects.

---

## Projects

Represents projects within a workspace.

### Primary Fields

- id
- workspace_id
- name
- slug
- description
- created_at
- updated_at

### Relationships

- One Workspace has many Projects.
- One Project belongs to one Workspace.
- One Project has many Task Lists.

---

## Task Lists

Represents workflow columns within a project.

### Primary Fields

- id
- project_id
- name
- color
- position
- created_at
- updated_at

### Relationships

- One Project has many Task Lists.
- One Task List belongs to one Project.
- One Task List has many Tasks.

---

## Tasks

Represents individual work items.

### Primary Fields

- id
- task_list_id
- title
- description
- priority
- position
- created_at
- updated_at

### Relationships

- One Task List has many Tasks.
- One Task belongs to one Task List.

---

# Relationship Summary

```text
User
│
├── has one ─────────► Profile
│
└── owns ────────────► Workspace
                           │
                           └── Project
                                 │
                                 └── Task List
                                       │
                                       └── Task
```

---

# Cardinality

| Relationship        | Type        |
| ------------------- | ----------- |
| User → Profile      | One-to-One  |
| User → Workspace    | One-to-Many |
| Workspace → Project | One-to-Many |
| Project → Task List | One-to-Many |
| Task List → Task    | One-to-Many |

---

# Foreign Keys

| Table      | Foreign Key  |
| ---------- | ------------ |
| profiles   | user_id      |
| workspaces | owner_id     |
| projects   | workspace_id |
| task_lists | project_id   |
| tasks      | task_list_id |

---

# Deletion Rules

The application maintains referential integrity through foreign key relationships.

Deleting a parent resource removes its dependent resources through cascading application behavior.

Examples include:

- Deleting a workspace removes its projects.
- Deleting a project removes its task lists.
- Deleting a task list removes its tasks.

---

# Database Design Principles

The database design follows these principles:

- Authentication data is separated from profile data.
- Every workspace has exactly one owner.
- Every project belongs to one workspace.
- Every task list belongs to one project.
- Every task belongs to one task list.
- Slugs are used for user-friendly resource identification where applicable.
- Foreign key relationships enforce data integrity.
- Parent-child relationships remain consistent throughout the system.
- The schema is normalized to reduce redundancy.

---

# Future Database Extensions

The current schema is intentionally designed to support future expansion.

Potential additions include:

- Workspace Members
- Invitations
- Role-Based Permissions
- Search Indexes
- Task Comments
- Activity Timeline
- Labels
- File Attachments
- Notifications
- Task Checklists
- Calendar Events
- Time Tracking
- AI-Assisted Features
- Public API Tokens
- Subscription and Billing

These additions can be integrated without major architectural changes due to the modular database design.

---

# Version Notes

This ERD represents the database schema implemented in **WorkNest Version 1.0.0**.

Future releases are expected to extend the schema while preserving compatibility with the existing relational architecture whenever practical.
