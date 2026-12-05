import api from "./axios";

/**
 * Get tasks for a task list.
 */
export const getTasks = async (taskListId, page = 1) => {
    const response = await api.get(
        `/task-lists/${taskListId}/tasks`,
        {
            params: {
                page,
            },
        }
    );

    return response.data;
};

/**
 * Get a single task.
 */
export const getTask = async (taskId) => {
    const response = await api.get(`/tasks/${taskId}`);

    return response.data;
};

/**
 * Create a task.
 */
export const createTask = async (taskListId, data) => {
    const response = await api.post(
        `/task-lists/${taskListId}/tasks`,
        data
    );

    return response.data;
};

/**
 * Update a task.
 */
export const updateTask = async (taskId, data) => {
    const response = await api.put(
        `/tasks/${taskId}`,
        data
    );

    return response.data;
};

/**
 * Move a task.
 */
export const moveTask = async (taskId, data) => {
    const response = await api.patch(
        `/tasks/${taskId}/move`,
        data
    );

    return response.data;
};

/**
 * Delete a task.
 */
export const deleteTask = async (taskId) => {
    const response = await api.delete(
        `/tasks/${taskId}`
    );

    return response.data;
};
