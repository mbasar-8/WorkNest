import { useEffect, useState } from "react";
import { getDashboard } from "../../api/dashboard";
import Navbar from "../../components/layout/Navbar";

export default function DashboardPage() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await getDashboard();
                setDashboard(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return <p className="p-6">Loading...</p>;
    }

    return (
    <>
        <Navbar />

        <main className="p-6">
            <h1 className="mb-6 text-3xl font-bold">
                Dashboard
            </h1>

            <pre className="overflow-auto rounded-lg bg-gray-100 p-4">
                {JSON.stringify(dashboard, null, 2)}
            </pre>
        </main>
    </>
);
}
