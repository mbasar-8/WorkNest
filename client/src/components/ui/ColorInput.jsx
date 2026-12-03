import { forwardRef } from "react";

const ColorInput = forwardRef(
    ({ className = "", ...props }, ref) => {
        return (
            <div className="flex items-center gap-3">
                <input
                    ref={ref}
                    type="color"
                    className={`h-12 w-16 cursor-pointer rounded-lg border border-gray-300 bg-white p-1 transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:bg-gray-100 ${className}`}
                    {...props}
                />

                <span className="text-sm text-gray-500">
                    Click to choose a color
                </span>
            </div>
        );
    }
);

ColorInput.displayName = "ColorInput";

export default ColorInput;
