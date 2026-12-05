export default function MoveTaskModal({
    task,
    taskLists,
    selectedTaskListId,
    setSelectedTaskListId,
    onMove,
    onClose,
    isSubmitting = false,
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Move Task
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-2xl leading-none text-gray-400 transition hover:text-gray-600"
                    >
                        &times;
                    </button>
                </div>

                <div className="space-y-5">
                    <div>
                        <p className="text-sm text-gray-500">
                            Task
                        </p>

                        <p className="mt-1 font-medium text-gray-900">
                            {task?.title}
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Move To
                        </label>

                        <select
                            value={selectedTaskListId}
                            onChange={(e) =>
                                setSelectedTaskListId(
                                    Number(e.target.value)
                                )
                            }
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        >
                            {taskLists.map((list) => (
                                <option
                                    key={list.id}
                                    value={list.id}
                                >
                                    {list.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={onMove}
                            disabled={isSubmitting}
                            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting
                                ? "Moving..."
                                : "Move"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
