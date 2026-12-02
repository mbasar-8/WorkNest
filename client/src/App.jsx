import { Routes, Route } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";

import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import DashboardPage from "./pages/dashboard/DashboardPage";

import ProtectedRoute from "./components/routes/ProtectedRoute";
import GuestRoute from "./components/routes/GuestRoute";

import WorkspaceListPage from "./pages/workspace/WorkspaceListPage";
import CreateWorkspacePage from "./pages/workspace/CreateWorkspacePage";
import EditWorkspacePage from "./pages/workspace/EditWorkspacePage";

import ProjectWorkspaceSelectPage from "./pages/project/ProjectWorkspaceSelectPage";
import ProjectListPage from "./pages/project/ProjectListPage";
import CreateProjectPage from "./pages/project/CreateProjectPage";
import EditProjectPage from "./pages/project/EditProjectPage";

import TaskListListPage from "./pages/taskList/TaskListPage";
import CreateTaskListPage from "./pages/taskList/CreateTaskListPage";
import EditTaskListPage from "./pages/taskList/EditTaskListPage";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />

            <Route
                element={
                    <GuestRoute>
                        <AuthLayout />
                    </GuestRoute>
                }
            >
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route
                    path="/dashboard"
                    element={<DashboardPage />}
                />

                <Route
                    path="/workspaces"
                    element={<WorkspaceListPage />}
                />

                <Route
                    path="/workspaces/create"
                    element={<CreateWorkspacePage />}
                />

                <Route
                    path="/workspaces/:slug/edit"
                    element={<EditWorkspacePage />}
                />

                <Route
                    path="/projects"
                    element={<ProjectWorkspaceSelectPage />}
                />

                <Route
                    path="/workspaces/:workspaceSlug/projects"
                    element={<ProjectListPage />}
                />

                <Route
                    path="/workspaces/:workspaceSlug/projects/create"
                    element={<CreateProjectPage />}
                />

                <Route
                    path="/workspaces/:workspaceSlug/projects/:projectSlug/edit"
                    element={<EditProjectPage />}
                />

                {/* Task Lists */}

                <Route
                    path="/workspaces/:workspaceSlug/projects/:projectSlug/task-lists"
                    element={<TaskListListPage />}
                />

                <Route
                    path="/workspaces/:workspaceSlug/projects/:projectSlug/task-lists/create"
                    element={<CreateTaskListPage />}
                />

                <Route
                    path="/workspaces/:workspaceSlug/projects/:projectSlug/task-lists/:taskListId/edit"
                    element={<EditTaskListPage />}
                />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}
