import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Label from "../ui/Label";
import Select from "../ui/Select";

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
        <Modal
            title="Move Task"
            onClose={onClose}
        >
            <div className="space-y-6">
                <div>
                    <p className="text-sm text-gray-500">
                        Task
                    </p>

                    <p className="mt-1 text-base font-semibold text-gray-900">
                        {task?.title}
                    </p>
                </div>

                <div>
                    <Label htmlFor="task-list">
                        Move To
                    </Label>

                    <Select
                        id="task-list"
                        value={selectedTaskListId}
                        onChange={(e) =>
                            setSelectedTaskListId(
                                Number(e.target.value)
                            )
                        }
                    >
                        {taskLists.map((list) => (
                            <option
                                key={list.id}
                                value={list.id}
                            >
                                {list.name}
                            </option>
                        ))}
                    </Select>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <Button
                        type="button"
                        onClick={onMove}
                        disabled={isSubmitting}
                        className="w-auto px-5"
                    >
                        {isSubmitting
                            ? "Moving..."
                            : "Move Task"}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
