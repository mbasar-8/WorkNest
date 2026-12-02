import { Link } from "react-router-dom";
import {
    Pencil,
    Trash2,
    ArrowUpDown,
    ListTodo,
} from "lucide-react";

export default function TaskListCard({
    workspaceSlug,
    projectSlug,
    taskList,
    onDelete,
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                    <div
                        className="h-4 w-4 rounded-full border"
                        style={{
                            backgroundColor:
                                taskList.color || "#6366f1",
                        }}
                    />

                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            {taskList.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            {taskList.project.name}
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Link
                        to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/${taskList.id}/edit`}
                        className="rounded-lg p-2 text-indigo-600 transition hover:bg-indigo-50"
                    >
                        <Pencil size={18} />
                    </Link>

                    <button
                        onClick={() => onDelete(taskList)}
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t pt-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                    <ArrowUpDown size={16} />
                    <span>Position: {taskList.position}</span>
                </div>

                <div className="flex items-center gap-2">
                    <ListTodo size={16} />
                    <span>Tasks</span>
                </div>
            </div>
        </div>
    );
}
