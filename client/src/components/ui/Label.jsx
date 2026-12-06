export default function Label({
    children,
    required = false,
    className = "",
    ...props
}) {
    return (
        <label
            className={`
                mb-1.5 block text-sm font-medium
                text-text-primary
                ${className}
            `}
            {...props}
        >
            {children}

            {required && (
                <span
                    className="ml-1 text-danger"
                    aria-hidden="true"
                >
                    *
                </span>
            )}
        </label>
    );
}
