import { forwardRef } from "react";

const DEFAULT_COLOR = "#E5E7EB";

const ColorInput = forwardRef(
    (
        {
            className = "",
            helperText = "Choose a color",
            value,
            ...props
        },
        ref
    ) => {
        const isValidColor =
            typeof value === "string" &&
            /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value);

        const safeValue = isValidColor ? value : DEFAULT_COLOR;

        return (
            <div className="flex items-center gap-3">
                <input
                    ref={ref}
                    type="color"
                    value={safeValue}
                    className={`
                        h-11 w-14 shrink-0 cursor-pointer
                        rounded-lg border border-border
                        bg-white p-1
                        outline-none transition-all duration-200
                        focus:border-brand-500
                        focus:ring-2 focus:ring-brand-100
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                        ${className}
                    `}
                    {...props}
                />

                {helperText && (
                    <span className="text-sm text-text-secondary">
                        {helperText}
                    </span>
                )}
            </div>
        );
    }
);

ColorInput.displayName = "ColorInput";

export default ColorInput;
