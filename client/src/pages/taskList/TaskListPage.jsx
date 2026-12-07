import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
    ArrowLeft,
    FolderKanban,
    Plus,
    RefreshCw,
} from "lucide-react";

import {
    getTaskLists,
    deleteTaskList,
} from "../../api/taskList";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
} from "../../api/task";

import TaskListColumn from "../../components/taskList/TaskListColumn";
import TaskListSkeleton from "../../components/taskList/TaskListSkeleton";
import TaskListEmpty from "../../components/taskList/TaskListEmpty";

import TaskCard from "../../components/tasks/TaskCard";
import TaskEmptyState from "../../components/tasks/TaskEmptyState";
import TaskModal from "../../components/tasks/TaskModal";
import MoveTaskModal from "../../components/tasks/MoveTaskModal";
import DeleteTaskListDialog from "../../components/taskList/DeleteTaskListDialog";
import DeleteTaskDialog from "../../components/tasks/DeleteTaskDialog";

import {
    DndContext,
    closestCenter,
    PointerSensor,
    KeyboardSensor,
    useSensor,
    useSensors,
    useDroppable,
} from "@dnd-kit/core";

import {
    SortableContext,
    verticalListSortingStrategy,
    sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";

const getErrorMessage = (error, fallback) =>
    error.response?.data?.message || fallback;

function DroppableTaskListColumn({
    workspaceSlug,
    projectSlug,
    taskList,
    tasks,
    onDelete,
    onAddTask,
    onEditTask,
    onMoveTask,
    onDeleteTask,
}) {
    const { setNodeRef, isOver } = useDroppable({
        id: `task-list-${taskList.id}`,
    });

    return (
        <div
            ref={setNodeRef}
            className={`w-80 flex-shrink-0 rounded-2xl transition-colors ${isOver ? "bg-indigo-50/70" : ""
                }`}
        >
            <TaskListColumn
                workspaceSlug={workspaceSlug}
                projectSlug={projectSlug}
                taskList={taskList}
                tasksCount={tasks.length}
                onDelete={onDelete}
                onAddTask={onAddTask}
            >
                {tasks.length === 0 ? (
                    <TaskEmptyState />
                ) : (
                    <SortableContext
                        items={tasks.map((task) => task.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="space-y-3">
                            {tasks.map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onEdit={onEditTask}
                                    onMove={onMoveTask}
                                    onDelete={onDeleteTask}
                                />
                            ))}
                        </div>
                    </SortableContext>
                )}
            </TaskListColumn>
        </div>
    );
}

export default function TaskListPage() {
    const { workspaceSlug, projectSlug } = useParams();

    const [taskLists, setTaskLists] = useState([]);
    const [tasksByList, setTasksByList] = useState({});

    const [currentPage, setCurrentPage] = useState(1);
    const [reloadVersion, setReloadVersion] = useState(0);

    const [loadedKey, setLoadedKey] = useState(null);
    const [boardError, setBoardError] = useState(null);

    const requestIdRef = useRef(0);

    const requestKey = `${workspaceSlug}:${projectSlug}:${currentPage}:${reloadVersion}`;
    const loading = loadedKey !== requestKey;

    const [meta, setMeta] = useState({
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
    });

    const [selectedTaskList, setSelectedTaskList] = useState(null);
    const [deletingTaskList, setDeletingTaskList] = useState(null);
    const [isDeletingTaskList, setIsDeletingTaskList] = useState(false);

    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isCreatingTask, setIsCreatingTask] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const [movingTask, setMovingTask] = useState(null);
    const [selectedMoveTaskListId, setSelectedMoveTaskListId] = useState(null);
    const [isMovingTask, setIsMovingTask] = useState(false);

    const [taskToDelete, setTaskToDelete] = useState(null);
    const [isDeleteTaskDialogOpen, setIsDeleteTaskDialogOpen] = useState(false);
    const [isDeletingTask, setIsDeletingTask] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        let cancelled = false;
        const requestId = ++requestIdRef.current;

        const loadBoard = async () => {
            try {

                const response = await getTaskLists(
                    workspaceSlug,
                    projectSlug,
                    currentPage
                );

                const lists = response.data ?? [];

                const taskResponses = await Promise.all(
                    lists.map((list) => getTasks(list.id))
                );

                const groupedTasks = {};

                lists.forEach((list, index) => {
                    groupedTasks[list.id] =
                        taskResponses[index].data ?? [];
                });

                if (cancelled || requestId !== requestIdRef.current) {
                    return;
                }

                setTaskLists(lists);
                setTasksByList(groupedTasks);

                setMeta({
                    current_page: response.meta?.current_page ?? currentPage,
                    last_page: response.meta?.last_page ?? 1,
                    per_page: response.meta?.per_page ?? 10,
                    total: response.meta?.total ?? lists.length,
                });

                setBoardError(null);
                setLoadedKey(requestKey);
            } catch (error) {
                if (cancelled || requestId !== requestIdRef.current) {
                    return;
                }

                setBoardError(
                    getErrorMessage(error, "Failed to load project board.")
                );

                setLoadedKey(requestKey);
            }
        };

        loadBoard();

        return () => {
            cancelled = true;
        };
    }, [
        workspaceSlug,
        projectSlug,
        currentPage,
        reloadVersion,
        requestKey,
    ]);

    const refreshBoard = (page = currentPage) => {
        if (page !== currentPage) {
            setCurrentPage(page);
            return;
        }

        setReloadVersion((version) => version + 1);
    };

    const findTask = (taskId) => {
        for (const listTasks of Object.values(tasksByList)) {
            const task = listTasks.find(
                (item) => String(item.id) === String(taskId)
            );

            if (task) {
                return task;
            }
        }

        return null;
    };

    const getTargetTaskListId = (overId) => {
        const targetTask = findTask(overId);

        if (targetTask?.task_list?.id != null) {
            return targetTask.task_list.id;
        }

        const targetId = String(overId);
        const prefix = "task-list-";

        if (targetId.startsWith(prefix)) {
            return targetId.slice(prefix.length);
        }

        return null;
    };

    const handleDragEnd = async ({ active, over }) => {
        if (!over || String(active.id) === String(over.id)) {
            return;
        }

        const activeTask = findTask(active.id);
        const targetTaskListId = getTargetTaskListId(over.id);

        if (!activeTask || targetTaskListId == null) {
            return;
        }

        if (
            String(activeTask.task_list?.id) ===
            String(targetTaskListId)
        ) {
            return;
        }

        try {
            await moveTask(activeTask.id, {
                task_list_id: targetTaskListId,
            });

            toast.success("Task moved successfully.");
            refreshBoard();
        } catch (error) {
            toast.error(
                getErrorMessage(error, "Failed to move task.")
            );
        }
    };

    const handleDelete = async () => {
        if (!deletingTaskList) {
            return;
        }

        setIsDeletingTaskList(true);

        try {
            await deleteTaskList(
                workspaceSlug,
                projectSlug,
                deletingTaskList.id
            );

            toast.success("Task list deleted successfully.");
            setDeletingTaskList(null);
            refreshBoard();
        } catch (error) {
            toast.error(
                getErrorMessage(error, "Failed to delete task list.")
            );
        } finally {
            setIsDeletingTaskList(false);
        }
    };

    const handleOpenCreateTask = (taskList) => {
        setSelectedTaskList(taskList);
        setEditingTask(null);
        setIsTaskModalOpen(true);
    };

    const handleCloseCreateTask = () => {
        setSelectedTaskList(null);
        setEditingTask(null);
        setIsTaskModalOpen(false);
    };

    const handleOpenEditTask = (taskList, task) => {
        setSelectedTaskList(taskList);
        setEditingTask(task);
        setIsTaskModalOpen(true);
    };

    const handleOpenMoveTask = (task) => {
        setMovingTask(task);
        setSelectedMoveTaskListId(task.task_list?.id ?? null);
    };

    const handleCloseMoveTask = () => {
        setMovingTask(null);
        setSelectedMoveTaskListId(null);
    };

    const handleMoveTask = async () => {
        if (!movingTask || selectedMoveTaskListId == null) {
            return;
        }

        setIsMovingTask(true);

        try {
            await moveTask(movingTask.id, {
                task_list_id: selectedMoveTaskListId,
            });

            toast.success("Task moved successfully.");
            handleCloseMoveTask();
            refreshBoard();
        } catch (error) {
            toast.error(
                getErrorMessage(error, "Failed to move task.")
            );
        } finally {
            setIsMovingTask(false);
        }
    };

    const handleSaveTask = async (formData) => {
        if (!selectedTaskList) {
            return;
        }

        setIsCreatingTask(true);

        try {
            if (editingTask) {
                await updateTask(editingTask.id, formData);
                toast.success("Task updated successfully.");
            } else {
                await createTask(selectedTaskList.id, formData);
                toast.success("Task created successfully.");
            }

            handleCloseCreateTask();
            refreshBoard();
        } catch (error) {
            toast.error(
                getErrorMessage(error, "Failed to save task.")
            );
        } finally {
            setIsCreatingTask(false);
        }
    };

    const handleDeleteTask = (task) => {
        setTaskToDelete(task);
        setIsDeleteTaskDialogOpen(true);
    };

    const handleCloseDeleteTaskDialog = () => {
        setTaskToDelete(null);
        setIsDeleteTaskDialogOpen(false);
    };

    const handleConfirmDeleteTask = async () => {
        if (!taskToDelete) {
            return;
        }

        setIsDeletingTask(true);

        try {
            await deleteTask(taskToDelete.id);

            toast.success("Task deleted successfully.");
            handleCloseDeleteTaskDialog();
            refreshBoard();
        } catch (error) {
            toast.error(
                getErrorMessage(error, "Failed to delete task.")
            );
        } finally {
            setIsDeletingTask(false);
        }
    };

    return (
        <>
            <DeleteTaskListDialog
                open={!!deletingTaskList}
                taskList={deletingTaskList}
                loading={isDeletingTaskList}
                onClose={() => setDeletingTaskList(null)}
                onConfirm={handleDelete}
            />

            <div className="min-w-0 space-y-6">
                <div className="space-y-4">
                    <Link
                        to={`/workspaces/${workspaceSlug}/projects`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
                    >
                        <ArrowLeft size={17} />
                        Back to Projects
                    </Link>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
                                <FolderKanban size={16} />
                                Project Board
                            </div>

                            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                                Task Lists
                            </h1>

                            <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-500">
                                Organize task lists and manage project tasks efficiently.
                            </p>
                        </div>

                        <Link
                            to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/create`}
                            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            <Plus size={18} />
                            Create Task List
                        </Link>
                    </div>
                </div>

                {loading ? (
                    <div className="flex gap-5 overflow-hidden">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <TaskListSkeleton key={index} />
                        ))}
                    </div>
                ) : boardError ? (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                        <h2 className="font-semibold text-red-900">
                            Unable to load project board
                        </h2>

                        <p className="mt-1 text-sm text-red-700">
                            {boardError}
                        </p>

                        <button
                            type="button"
                            onClick={() => refreshBoard()}
                            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                        >
                            <RefreshCw size={16} />
                            Try Again
                        </button>
                    </div>
                ) : taskLists.length === 0 ? (
                    <TaskListEmpty
                        workspaceSlug={workspaceSlug}
                        projectSlug={projectSlug}
                    />
                ) : (
                    <>
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
                                <div className="flex w-max min-w-full items-start gap-4">
                                    {taskLists.map((taskList) => (
                                        <DroppableTaskListColumn
                                            key={taskList.id}
                                            workspaceSlug={workspaceSlug}
                                            projectSlug={projectSlug}
                                            taskList={taskList}
                                            tasks={tasksByList[taskList.id] ?? []}
                                            onDelete={setDeletingTaskList}
                                            onAddTask={handleOpenCreateTask}
                                            onEditTask={(task) =>
                                                handleOpenEditTask(taskList, task)
                                            }
                                            onMoveTask={handleOpenMoveTask}
                                            onDeleteTask={handleDeleteTask}
                                        />
                                    ))}
                                </div>
                            </div>
                        </DndContext>

                        {meta.last_page > 1 && (
                            <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-5 sm:flex-row">
                                <p className="text-sm text-gray-500">
                                    Page {meta.current_page} of {meta.last_page}{" "}
                                    ({meta.total} task lists)
                                </p>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        disabled={currentPage <= 1 || loading}
                                        onClick={() => refreshBoard(currentPage - 1)}
                                        className="min-h-10 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Previous
                                    </button>

                                    <button
                                        type="button"
                                        disabled={
                                            currentPage >= meta.last_page || loading
                                        }
                                        onClick={() => refreshBoard(currentPage + 1)}
                                        className="min-h-10 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            <DeleteTaskDialog
                open={isDeleteTaskDialogOpen}
                task={taskToDelete}
                loading={isDeletingTask}
                onClose={handleCloseDeleteTaskDialog}
                onConfirm={handleConfirmDeleteTask}
            />

            {isTaskModalOpen && (
                <TaskModal
                    title={
                        editingTask
                            ? `Edit Task • ${selectedTaskList?.name}`
                            : `Create Task • ${selectedTaskList?.name}`
                    }
                    initialValues={
                        editingTask ?? {
                            title: "",
                            description: "",
                            priority: "medium",
                            due_date: "",
                        }
                    }
                    onSubmit={handleSaveTask}
                    isSubmitting={isCreatingTask}
                    submitText={editingTask ? "Update Task" : "Create Task"}
                    onClose={handleCloseCreateTask}
                />
            )}

            {movingTask && (
                <MoveTaskModal
                    task={movingTask}
                    taskLists={taskLists}
                    selectedTaskListId={selectedMoveTaskListId}
                    setSelectedTaskListId={setSelectedMoveTaskListId}
                    onMove={handleMoveTask}
                    onClose={handleCloseMoveTask}
                    isSubmitting={isMovingTask}
                />
            )}
        </>
    );
}
