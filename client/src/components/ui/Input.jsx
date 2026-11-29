export default function Input({
    type = "text",
    className = "",
    ...props
}) {
    return (
        <input
            type={type}
            className={`w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-violet-600 ${className}`}
            {...props}
        />
    );
}
