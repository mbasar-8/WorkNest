import { Routes, Route } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";

import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import VerifyEmailPage from "./pages/auth/VerifyEmailPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

import DashboardPage from "./pages/dashboard/DashboardPage";

import ProtectedRoute from "./components/routes/ProtectedRoute";
import GuestRoute from "./components/routes/GuestRoute";

import WorkspaceListPage from "./pages/workspace/WorkspaceListPage";
import CreateWorkspacePage from "./pages/workspace/CreateWorkspacePage";
import EditWorkspacePage from "./pages/workspace/EditWorkspacePage";

import ProjectListPage from "./pages/project/ProjectListPage";
import CreateProjectPage from "./pages/project/CreateProjectPage";
import EditProjectPage from "./pages/project/EditProjectPage";

import TaskListListPage from "./pages/taskList/TaskListPage";
import CreateTaskListPage from "./pages/taskList/CreateTaskListPage";
import EditTaskListPage from "./pages/taskList/EditTaskListPage";

import ProfilePage from "./pages/profile/ProfilePage";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />

            <Route
                path="/auth"
                element={
                    <GuestRoute>
                        <AuthLayout />
                    </GuestRoute>
                }
            >
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="verify-email" element={<VerifyEmailPage />} />
                <Route path="forgot-password" element={<ForgotPasswordPage />} />
                <Route path="reset-password" element={<ResetPasswordPage />} />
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
                    path="/profile"
                    element={<ProfilePage />}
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
