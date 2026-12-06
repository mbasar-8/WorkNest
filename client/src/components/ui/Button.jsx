import { LoaderCircle } from "lucide-react";

const variants = {
    primary:
        "bg-brand-600 text-white shadow-sm hover:bg-brand-700 focus-visible:ring-brand-500",

    secondary:
        "bg-brand-50 text-brand-700 hover:bg-brand-100 focus-visible:ring-brand-500",

    outline:
        "border border-border-strong bg-white text-text-primary hover:bg-slate-50 focus-visible:ring-brand-500",

    ghost:
        "bg-transparent text-text-secondary hover:bg-slate-100 hover:text-text-primary focus-visible:ring-brand-500",

    danger:
        "bg-danger text-white shadow-sm hover:bg-red-700 focus-visible:ring-red-500",

    success:
        "bg-success text-white shadow-sm hover:bg-green-700 focus-visible:ring-green-500",
};

const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3 text-sm",
};

export default function Button({
    children,
    type = "button",
    variant = "primary",
    size = "md",
    loading = false,
    loadingText,
    fullWidth = true,
    disabled = false,
    className = "",
    ...props
}) {
    const variantClass = variants[variant] ?? variants.primary;
    const sizeClass = sizes[size] ?? sizes.md;

    return (
        <button
            type={type}
            disabled={disabled || loading}
            aria-busy={loading}
            className={`
                inline-flex items-center justify-center gap-2
                rounded-lg font-semibold
                transition-colors duration-200
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-offset-2
                disabled:cursor-not-allowed disabled:opacity-50
                ${fullWidth ? "w-full" : "w-auto"}
                ${variantClass}
                ${sizeClass}
                ${className}
            `}
            {...props}
        >
            {loading && (
                <LoaderCircle
                    size={16}
                    className="shrink-0 animate-spin"
                    aria-hidden="true"
                />
            )}

            {loading && loadingText ? loadingText : children}
        </button>
    );
}
