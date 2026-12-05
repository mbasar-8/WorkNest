import clsx from "clsx";

const priorityConfig = {
    low: {
        label: "Low",
        className:
            "bg-green-100 text-green-700 border border-green-200",
    },
    medium: {
        label: "Medium",
        className:
            "bg-blue-100 text-blue-700 border border-blue-200",
    },
    high: {
        label: "High",
        className:
            "bg-orange-100 text-orange-700 border border-orange-200",
    },
    urgent: {
        label: "Urgent",
        className:
            "bg-red-100 text-red-700 border border-red-200",
    },
};

export default function TaskPriorityBadge({
    priority = "medium",
}) {
    const config =
        priorityConfig[priority] ??
        priorityConfig.medium;

    return (
        <span
            className={clsx(
                "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                config.className
            )}
        >
            {config.label}
        </span>
    );
}
