const paddings = {
    none: "p-0",
    sm: "p-4",
    md: "p-5",
    lg: "p-6",
    xl: "p-8",
};

const shadows = {
    none: "shadow-none",
    sm: "shadow-sm",
    md: "shadow-md",
};

const variants = {
    default: "border border-border bg-white",
    bordered: "border border-border bg-white",
    elevated: "border border-transparent bg-white",
    flat: "border border-transparent bg-slate-50",
};

export default function Card({
    children,
    className = "",
    padding = "lg",
    shadow = "sm",
    variant = "default",
    ...props
}) {
    const paddingClass = paddings[padding] ?? paddings.lg;
    const shadowClass = shadows[shadow] ?? shadows.sm;
    const variantClass = variants[variant] ?? variants.default;

    return (
        <div
            className={`
                min-w-0 rounded-xl
                ${paddingClass}
                ${shadowClass}
                ${variantClass}
                ${className}
            `}
            {...props}
        >
            {children}
        </div>
    );
}
