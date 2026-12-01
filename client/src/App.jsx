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
    </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}
