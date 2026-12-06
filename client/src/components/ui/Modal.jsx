
import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export default function Modal({
    title,
    children,
    onClose,
    size = "md",
    closeOnBackdrop = true,
    closeOnEscape = true,
    showCloseButton = true,
    className = "",
    bodyClassName = "",
}) {
    const dialogRef = useRef(null);
    const titleId = useId();
    const onCloseRef = useRef(onClose);

    const sizes = {
        sm: "max-w-sm",
        md: "max-w-lg",
        lg: "max-w-2xl",
        xl: "max-w-4xl",
        full: "max-w-6xl",
    };

    const sizeClass = sizes[size] ?? sizes.md;

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const previousActiveElement = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const focusInitialElement = () => {
            const closeButton = dialogRef.current?.querySelector(
                "[data-modal-close]"
            );

            if (closeButton) {
                closeButton.focus();
            } else {
                dialogRef.current?.focus();
            }
        };

        focusInitialElement();

        const handleKeyDown = (event) => {
            if (event.key === "Escape" && closeOnEscape) {
                event.preventDefault();
                onCloseRef.current?.();
                return;
            }

            if (event.key !== "Tab") {
                return;
            }

            const focusableElements =
                dialogRef.current?.querySelectorAll(
                    [
                        "a[href]",
                        "button:not([disabled])",
                        "input:not([disabled])",
                        "select:not([disabled])",
                        "textarea:not([disabled])",
                        '[tabindex]:not([tabindex="-1"])',
                    ].join(",")
                );

            if (!focusableElements?.length) {
                event.preventDefault();
                dialogRef.current?.focus();
                return;
            }

            const firstElement = focusableElements[0];
            const lastElement =
                focusableElements[focusableElements.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {
                event.preventDefault();
                lastElement.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);

            document.body.style.overflow = previousOverflow;

            if (previousActiveElement?.isConnected) {
                previousActiveElement.focus();
            }
        };
    }, [closeOnEscape]);

    const handleBackdropClick = (event) => {
        if (
            closeOnBackdrop &&
            event.target === event.currentTarget
        ) {
            onCloseRef.current?.();
        }
    };

    return (
        <div
            className="
                fixed inset-0 z-50
                flex items-center justify-center
                bg-slate-950/50
                p-3 sm:p-5
                backdrop-blur-[2px]
            "
            onClick={handleBackdropClick}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                tabIndex={-1}
                className={`
                    flex w-full ${sizeClass}
                    max-h-[calc(100dvh-1.5rem)]
                    flex-col overflow-hidden
                    rounded-2xl border border-border
                    bg-white shadow-2xl
                    outline-none
                    sm:max-h-[calc(100dvh-2.5rem)]
                    ${className}
                `}
            >
                <div className="
                    flex shrink-0 items-center justify-between
                    gap-4 border-b border-border
                    px-5 py-4 sm:px-6
                ">
                    {title && (
                        <h2
                            id={titleId}
                            className="
                                min-w-0 text-base font-semibold
                                text-text-primary sm:text-lg
                            "
                        >
                            {title}
                        </h2>
                    )}

                    {showCloseButton && (
                        <button
                            type="button"
                            data-modal-close
                            onClick={() => onCloseRef.current?.()}
                            aria-label="Close dialog"
                            className="
                                ml-auto shrink-0 rounded-lg p-2
                                text-text-muted
                                transition-colors
                                hover:bg-slate-100
                                hover:text-text-primary
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-brand-500
                            "
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                    )}
                </div>

                <div className={`
                    min-h-0 flex-1 overflow-y-auto
                    p-5 sm:p-6
                    ${bodyClassName}
                `}>
                    {children}
                </div>
            </div>
        </div>
    );
}
