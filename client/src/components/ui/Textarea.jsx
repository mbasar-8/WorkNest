export default function Textarea({
    className = "",
    ...props
}) {
    return (
        <textarea
            className={`w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 ${className}`}
            {...props}
        />
    );
}
