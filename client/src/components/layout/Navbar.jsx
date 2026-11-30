import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../ui/Button";
import { logout as logoutApi } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";

export default function Navbar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logoutApi();
        } catch (error) {
            // যদি token invalid হয়, তবুও local logout হবে
            console.error(error);
        } finally {
            logout();

            toast.success("Logged out successfully.");

            navigate("/login");
        }
    };

    return (
        <header className="flex items-center justify-between border-b p-4">
            <h1 className="text-xl font-bold">
                WorkNest
            </h1>

            <Button onClick={handleLogout}>
                Logout
            </Button>
        </header>
    );
}
