import { ChevronDown } from "lucide-react";

export default function Select({
    className = "",
    children,
    error = false,
    ...props
}) {
    const hasError = Boolean(error);

    return (
        <div className="relative w-full">
            <select
                aria-invalid={hasError || undefined}
                className={`
                    w-full appearance-none rounded-lg border
                    bg-white py-2.5 pl-3.5 pr-10
                    text-sm text-text-primary
                    outline-none transition-all duration-200

                    focus:border-brand-500
                    focus:ring-2 focus:ring-brand-100

                    disabled:cursor-not-allowed
                    disabled:bg-slate-50
                    disabled:text-text-muted

                    ${hasError
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-border"
                    }

                    ${className}
                `}
                {...props}
            >
                {children}
            </select>

            <ChevronDown
                size={16}
                className="
                    pointer-events-none absolute right-3.5
                    top-1/2 -translate-y-1/2
                    text-text-muted
                "
                aria-hidden="true"
            />
        </div>
    );
}
