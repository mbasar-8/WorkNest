import { AlertCircle } from "lucide-react";

export default function FormError({
    message,
    className = "",
}) {
    if (!message) {
        return null;
    }

    return (
        <p
            role="alert"
            aria-live="polite"
            className={`
                mt-1.5 flex items-start gap-1.5
                text-xs font-medium text-danger
                ${className}
            `}
        >
            <AlertCircle
                size={14}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
            />

            <span>{message}</span>
        </p>
    );
}
