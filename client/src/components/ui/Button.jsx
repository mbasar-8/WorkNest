export default function Button({
    children,
    type = "button",
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`w-full rounded-xl bg-violet-600 px-4 py-3 text-white font-medium transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
