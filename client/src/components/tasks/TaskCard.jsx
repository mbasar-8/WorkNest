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
        <div
            ref={setNodeRef}
            style={style}
            className={`cursor-default rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${isDragging
                    ? "scale-[0.98] rotate-[1deg] opacity-60 shadow-xl"
                    : ""
                }`}
        >
            <div className="flex items-start justify-between gap-3">
                <button
                    type="button"
                    {...attributes}
                    {...listeners}
                    className="mt-1 cursor-grab rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 active:cursor-grabbing"
                    title="Drag Task"
                >
                    <GripVertical size={18} />
                </button>

                <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-base font-semibold leading-6 text-gray-900">
                        {task.title}
                    </h3>

                    {task.description && (
                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
                            {task.description}
                        </p>
                    )}
                </div>

                <TaskPriorityBadge priority={task.priority} />
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays size={16} />

                    <span>
                        {task.due_date || "No due date"}
                    </span>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => onEdit(task)}
                        className="rounded-lg p-2 text-gray-500 transition hover:scale-105 hover:bg-indigo-50 hover:text-indigo-600"
                        title="Edit Task"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onMove(task)}
                        className="rounded-lg p-2 text-gray-500 transition hover:scale-105 hover:bg-amber-50 hover:text-amber-600"
                        title="Move Task"
                    >
                        <ArrowRightLeft size={18} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(task)}
                        className="rounded-lg p-2 text-gray-500 transition hover:scale-105 hover:bg-red-50 hover:text-red-600"
                        title="Delete Task"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
