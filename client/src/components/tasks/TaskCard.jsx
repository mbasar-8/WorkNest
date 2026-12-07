import {
    CalendarDays,
    Pencil,
    Trash2,
    ArrowRightLeft,
    GripVertical,
} from "lucide-react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import TaskPriorityBadge from "./TaskPriorityBadge";

export default function TaskCard({
    task,
    onEdit,
    onMove,
    onDelete,
}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task.id,
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <article
            ref={setNodeRef}
            style={style}
            className={`
                rounded-xl border border-border bg-white p-4 shadow-sm
                transition-[box-shadow,border-color,opacity]
                duration-200 hover:border-brand-200 hover:shadow-md
                ${isDragging
                    ? "z-10 scale-[0.98] rotate-[1deg] opacity-50 shadow-lg"
                    : ""
                }
            `}
        >
            <div className="flex items-start gap-3">
                <button
                    type="button"
                    {...attributes}
                    {...listeners}
                    aria-label={`Drag task: ${task.title}`}
                    title="Drag Task"
                    className="
                        mt-0.5 shrink-0 cursor-grab rounded-md p-1
                        text-text-muted transition-colors
                        hover:bg-slate-100 hover:text-text-secondary
                        active:cursor-grabbing
                        focus-visible:outline-none focus-visible:ring-2
                        focus-visible:ring-brand-500
                    "
                >
                    <GripVertical size={18} aria-hidden="true" />
                </button>

                <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-sm font-semibold leading-6 text-text-primary">
                        {task.title}
                    </h3>

                    {task.description && (
                        <p className="mt-2 line-clamp-3 text-sm leading-5 text-text-secondary">
                            {task.description}
                        </p>
                    )}
                </div>

                <div className="shrink-0">
                    <TaskPriorityBadge priority={task.priority} />
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                <div className="flex min-w-0 items-center gap-2 text-xs text-text-muted">
                    <CalendarDays
                        size={15}
                        className="shrink-0"
                        aria-hidden="true"
                    />

                    <span className="truncate">
                        {task.due_date || "No due date"}
                    </span>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                    <button
                        type="button"
                        onClick={() => onEdit(task)}
                        aria-label={`Edit task: ${task.title}`}
                        title="Edit Task"
                        className="
                            rounded-lg p-2 text-text-muted
                            transition-colors hover:bg-brand-50
                            hover:text-brand-600
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-brand-500
                        "
                    >
                        <Pencil size={16} aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        onClick={() => onMove(task)}
                        aria-label={`Move task: ${task.title}`}
                        title="Move Task"
                        className="
                            rounded-lg p-2 text-text-muted
                            transition-colors hover:bg-amber-50
                            hover:text-amber-600
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-brand-500
                        "
                    >
                        <ArrowRightLeft size={16} aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(task)}
                        aria-label={`Delete task: ${task.title}`}
                        title="Delete Task"
                        className="
                            rounded-lg p-2 text-text-muted
                            transition-colors hover:bg-red-50
                            hover:text-red-600
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-red-500
                        "
                    >
                        <Trash2 size={16} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </article>
    );
}
