import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Plus } from "lucide-react";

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

import {
    DndContext,
    closestCenter,
    PointerSensor,
    KeyboardSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";

import {
    SortableContext,
    verticalListSortingStrategy,
    sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";

export default function TaskListListPage() {
    const { workspaceSlug, projectSlug } = useParams();

    const [taskLists, setTaskLists] = useState([]);
    const [tasksByList, setTasksByList] = useState({});

    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);

    const [meta, setMeta] = useState({
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
    });

    const [selectedTaskList, setSelectedTaskList] = useState(null);

    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

    const [isCreatingTask, setIsCreatingTask] = useState(false);

    const [editingTask, setEditingTask] = useState(null);

    const [movingTask, setMovingTask] = useState(null);

    const [selectedMoveTaskListId, setSelectedMoveTaskListId] =
        useState(null);

    const [isMovingTask, setIsMovingTask] =
        useState(false);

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

    const fetchTaskLists = async (page = 1) => {
        const response = await getTaskLists(
            workspaceSlug,
            projectSlug,
            page
        );

        const lists = response.data ?? [];

        setTaskLists(lists);
        setMeta(response.meta);
        setCurrentPage(page);

        return lists;
    };

    const fetchTasks = async (lists) => {
        if (lists.length === 0) {
            setTasksByList({});
            return;
        }

        const taskResponses = await Promise.all(
            lists.map((list) =>
                getTasks(list.id).catch(() => ({
                    data: [],
                }))
            )
        );

        const groupedTasks = {};

        lists.forEach((list, index) => {
            groupedTasks[list.id] =
                taskResponses[index].data ?? [];
        });

        setTasksByList(groupedTasks);
    };

    const refreshBoard = async (page = currentPage) => {
        setLoading(true);

        try {
            const lists = await fetchTaskLists(page);

            await fetchTasks(lists);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load project board."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshBoard(currentPage);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workspaceSlug, projectSlug]);

    const handleDelete = async (taskList) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${taskList.name}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteTaskList(
                workspaceSlug,
                projectSlug,
                taskList.id
            );

            toast.success(
                "Task list deleted successfully."
            );

            await refreshBoard(currentPage);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete task list."
            );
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

        setSelectedMoveTaskListId(
            task.task_list.id
        );
    };

    const handleMoveTask = async () => {
        if (!movingTask || !selectedMoveTaskListId) {
            return;
        }

        setIsMovingTask(true);

        try {
            await moveTask(movingTask.id, {
                task_list_id: selectedMoveTaskListId,
            });

            toast.success("Task moved successfully.");

            handleCloseMoveTask();

            await refreshBoard(currentPage);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to move task."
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
                await createTask(
                    selectedTaskList.id,
                    formData
                );

                toast.success("Task created successfully.");
            }

            handleCloseCreateTask();

            await refreshBoard(currentPage);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to save task."
            );
        } finally {
            setIsCreatingTask(false);
        }
    };

    const handleCloseMoveTask = () => {
        setMovingTask(null);

        setSelectedMoveTaskListId(null);
    };

    const handleDeleteTask = async (task) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteTask(task.id);

            toast.success("Task deleted successfully.");

            await refreshBoard(currentPage);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete task."
            );
        }
    };

    const findContainer = (taskId) => {
        for (const listId in tasksByList) {
            if (
                tasksByList[listId].some(
                    (task) => task.id === taskId
                )
            ) {
                return Number(listId);
            }
        }

        return null;
    };

    const findTask = (taskId) => {
        for (const listId in tasksByList) {
            const task = tasksByList[listId].find(
                (task) => task.id === taskId
            );

            if (task) {
                return task;
            }
        }

        return null;
    };

    const handleDragEnd = async (event) => {
        const { active, over } = event;

        if (!over) {
            return;
        }

        if (active.id === over.id) {
            return;
        }

        const activeTask = findTask(active.id);
        const targetTask = findTask(over.id);

        if (!activeTask || !targetTask) {
            return;
        }

        if (activeTask.task_list.id === targetTask.task_list.id) {
            return;
        }

        try {
            await moveTask(activeTask.id, {
                task_list_id: targetTask.task_list.id,
            });

            await refreshBoard(currentPage);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to move task."
            );
        }
    };

    return (
        <>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Project Board
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Organize and manage your project tasks.
                        </p>
                    </div>

                    <Link
                        to={`/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/create`}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                    >
                        <Plus size={18} />
                        Create Task List
                    </Link>
                </div>

                {loading ? (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <TaskListSkeleton key={index} />
                        ))}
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
                            <div className="flex gap-6 overflow-x-auto pb-2">
                                {taskLists.map((taskList) => {
                                    const tasks =
                                        tasksByList[taskList.id] ?? [];

                                    return (
                                        <div
                                            key={taskList.id}
                                            className="w-80 flex-shrink-0"
                                        >
                                            <TaskListColumn
                                                workspaceSlug={workspaceSlug}
                                                projectSlug={projectSlug}
                                                taskList={taskList}
                                                tasksCount={tasks.length}
                                                onDelete={handleDelete}
                                                onAddTask={handleOpenCreateTask}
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
                                                                    onEdit={(task) =>
                                                                        handleOpenEditTask(taskList, task)
                                                                    }
                                                                    onMove={handleOpenMoveTask}
                                                                    onDelete={(task) =>
                                                                        handleDeleteTask(task)
                                                                    }
                                                                />
                                                            ))}
                                                        </div>
                                                    </SortableContext>
                                                )}
                                            </TaskListColumn>
                                        </div>
                                    );
                                })}
                            </div>
                        </DndContext>

                        {meta.last_page > 1 && (
                            <div className="flex items-center   justify-center gap-2 pt-4">
                                <button
                                    type="button"
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        refreshBoard(currentPage - 1)
                                    }
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Previous
                                </button>

                                <span className="text-sm text-gray-600">
                                    Page {meta.current_page} of{" "}
                                    {meta.last_page}
                                </span>

                                <button
                                    type="button"
                                    disabled={
                                        currentPage === meta.last_page
                                    }
                                    onClick={() =>
                                        refreshBoard(currentPage + 1)
                                    }
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div >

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
                    submitText={
                        editingTask
                            ? "Update Task"
                            : "Create Task"
                    }
                    onClose={handleCloseCreateTask}
                />
            )
            }

            {
                movingTask && (
                    <MoveTaskModal
                        task={movingTask}
                        taskLists={taskLists}
                        selectedTaskListId={selectedMoveTaskListId}
                        setSelectedTaskListId={
                            setSelectedMoveTaskListId
                        }
                        onMove={handleMoveTask}
                        onClose={handleCloseMoveTask}
                        isSubmitting={isMovingTask}
                    />
                )
            }
        </>
    );
}
