import { forwardRef } from "react";

const ColorInput = forwardRef(
    (
        {
            className = "",
            helperText = "Choose a color",
            ...props
        },
        ref
    ) => {
        return (
            <div className="flex items-center gap-3">
                <input
                    ref={ref}
                    type="color"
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
