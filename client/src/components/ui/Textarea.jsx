export default function Textarea({
    className = "",
    error = false,
    resize = "vertical",
    ...props
}) {
    const hasError = Boolean(error);

    const resizeClass = {
        none: "resize-none",
        vertical: "resize-y",
        horizontal: "resize-x",
        both: "resize",
    }[resize] ?? "resize-y";

    return (
        <textarea
            aria-invalid={hasError || undefined}
            className={`
                w-full rounded-lg border bg-white
                px-3.5 py-2.5 text-sm text-text-primary
                placeholder:text-text-muted
                outline-none transition-all duration-200

                focus:border-brand-500
                focus:ring-2 focus:ring-brand-100

                disabled:cursor-not-allowed
                disabled:bg-slate-50
                disabled:text-text-muted

                ${resizeClass}

                ${hasError
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-border"
                }

                ${className}
            `}
            {...props}
        />
    );
}
