import { Navigate, Link } from "react-router-dom";
import {
    ArrowRight,
    CheckCircle2,
    LayoutDashboard,
    ListChecks,
    Users,
} from "lucide-react";

const features = [
    {
        icon: LayoutDashboard,
        title: "Organize Workspaces",
        description:
            "Keep your work organized with dedicated workspaces and projects.",
    },
    {
        icon: ListChecks,
        title: "Manage Tasks",
        description:
            "Break projects into manageable task lists and track progress.",
    },
    {
        icon: Users,
        title: "Stay in Control",
        description:
            "Get a clear overview of your work and keep everything on track.",
    },
];

export default function HomePage() {
    const hasToken = Boolean(localStorage.getItem("token"));

    if (hasToken) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <main className="relative z-10 min-h-screen overflow-hidden bg-background">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px] bg-gradient-to-b from-brand-50/80 via-brand-50/30 to-transparent"
            />

            <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 sm:px-8">
                <header className="flex h-20 items-center justify-between">
                    <Link
                        to="/"
                        aria-label="WorkNest home"
                        className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                    >
                        <img
                            src="/logo-dark.svg"
                            alt="WorkNest"
                            className="h-10 w-auto"
                        />
                    </Link>

                    <Link
                        to="/auth/login"
                        className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-text-secondary transition hover:bg-white hover:text-brand-700"
                    >
                        Sign In
                        <ArrowRight size={16} />
                    </Link>
                </header>

                <section className="flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-20">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-4 py-2 text-xs font-semibold text-brand-700 shadow-sm sm:text-sm">
                        <span className="h-2 w-2 rounded-full bg-brand-500" />
                        A better way to manage your work
                    </div>

                    <h1 className="mt-7 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                        Bring your projects
                        <span className="block text-brand-600">
                            together in one place.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
                        WorkNest helps you organize workspaces, manage
                        projects, structure tasks, and keep your work moving
                        forward with clarity.
                    </p>

                    <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                        <Link
                            to="/auth/register"
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                        >
                            Get Started
                            <ArrowRight size={17} />
                        </Link>

                        <Link
                            to="/auth/login"
                            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border-strong bg-white px-7 py-3 text-sm font-semibold text-text-primary transition hover:border-brand-200 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                        >
                            Sign In
                        </Link>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-text-secondary sm:text-sm">
                        {[
                            "Organized workflows",
                            "Clear task tracking",
                            "Project visibility",
                        ].map((item) => (
                            <span
                                key={item}
                                className="inline-flex items-center gap-2"
                            >
                                <CheckCircle2
                                    size={16}
                                    className="text-emerald-600"
                                />
                                {item}
                            </span>
                        ))}
                    </div>
                </section>

                <section className="grid gap-4 border-t border-border py-10 sm:grid-cols-3 sm:gap-5 sm:py-12">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                key={feature.title}
                                className="rounded-xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                            >
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50">
                                    <Icon
                                        size={21}
                                        className="text-brand-600"
                                    />
                                </div>

                                <h2 className="mt-4 text-base font-semibold text-text-primary">
                                    {feature.title}
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-text-secondary">
                                    {feature.description}
                                </p>
                            </article>
                        );
                    })}
                </section>

                <footer className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-center sm:flex-row sm:text-left">
                    <p className="text-xs text-text-muted">
                        © {new Date().getFullYear()} WorkNest. All rights
                        reserved.
                    </p>

                    <p className="text-xs text-text-muted">
                        Organize work. Move forward.
                    </p>
                </footer>
            </div>
        </main>
    );
}
