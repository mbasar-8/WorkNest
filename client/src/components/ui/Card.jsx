export default function Card({
    children,
    className = "",
    ...props
}) {
    return (
        <div
            className={`rounded-xl bg-white p-8 shadow-lg ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}
