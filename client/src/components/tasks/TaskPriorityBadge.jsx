import clsx from "clsx";

const priorityConfig = {
    low: {
        label: "Low",
        className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    medium: {
        label: "Medium",
        className: "border-brand-200 bg-brand-50 text-brand-700",
    },
    high: {
        label: "High",
        className: "border-amber-200 bg-amber-50 text-amber-700",
    },
    urgent: {
        label: "Urgent",
        className: "border-red-200 bg-red-50 text-red-700",
    },
};

export default function TaskPriorityBadge({
    priority = "medium",
}) {
    const config =
        priorityConfig[priority] ?? priorityConfig.medium;

    return (
        <span
            className={clsx(
                "inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
                config.className
            )}
        >
            {config.label}
        </span>
    );
}
