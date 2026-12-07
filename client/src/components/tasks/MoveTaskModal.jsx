import { ArrowRightLeft } from "lucide-react";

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
            <div className="space-y-5">
                <div className="rounded-xl border border-border bg-slate-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                        Selected Task
                    </p>

                    <p className="mt-2 break-words text-sm font-semibold text-text-primary">
                        {task?.title}
                    </p>
                </div>

                <div>
                    <Label htmlFor="task-list">
                        Destination Task List
                    </Label>

                    <Select
                        id="task-list"
                        value={selectedTaskListId}
                        disabled={isSubmitting || !taskLists?.length}
                        onChange={(event) =>
                            setSelectedTaskListId(
                                Number(event.target.value)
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

                    <p className="mt-2 text-xs text-text-muted">
                        Choose the task list where this task should be moved.
                    </p>
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        fullWidth={false}
                        disabled={isSubmitting}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        fullWidth={false}
                        loading={isSubmitting}
                        loadingText="Moving..."
                        disabled={!taskLists?.length}
                        onClick={onMove}
                    >
                        <ArrowRightLeft size={16} />
                        Move Task
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
