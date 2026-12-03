export default function Input({
    type = "text",
    className = "",
    ...props
}) {
    return (
        <input
            type={type}
            className={`w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:bg-gray-100 ${className}`}
            {...props}
        />
    );
}
