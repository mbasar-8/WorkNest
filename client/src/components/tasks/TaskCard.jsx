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
            className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md ${isDragging ? "opacity-50" : ""
                }`}
        >
            <div className="flex items-start justify-between gap-3">
                <button
                    type="button"
                    {...attributes}
                    {...listeners}
                    className="mt-1 cursor-grab rounded-md p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 active:cursor-grabbing"
                    title="Drag task"
                >
                    <GripVertical size={18} />
                </button>
                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-semibold text-gray-900">
                        {task.title}
                    </h3>

                    {task.description && (
                        <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                            {task.description}
                        </p>
                    )}
                </div>

                <TaskPriorityBadge priority={task.priority} />
            </div>

            <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays size={16} />

                    <span>
                        {task.due_date
                            ? task.due_date
                            : "No due date"}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => onEdit(task)}
                        className="rounded-lg p-2 text-indigo-600 transition hover:bg-indigo-50"
                        title="Edit Task"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onMove(task)}
                        className="rounded-lg p-2 text-amber-600 transition hover:bg-amber-50"
                        title="Move Task"
                    >
                        <ArrowRightLeft size={18} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(task)}
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                        title="Delete Task"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
