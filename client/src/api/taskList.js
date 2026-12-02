import api from "./axios";

export const getTaskLists = async (
    workspaceSlug,
    projectSlug,
    page = 1
) => {
    const response = await api.get(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`,
        {
            params: { page },
        }
    );

    return response.data;
};

export const getTaskList = async (
    workspaceSlug,
    projectSlug,
    taskListId
) => {
    const response = await api.get(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/${taskListId}`
    );

    return response.data;
};

export const createTaskList = async (
    workspaceSlug,
    projectSlug,
    data
) => {
    const response = await api.post(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists`,
        data
    );

    return response.data;
};

export const updateTaskList = async (
    workspaceSlug,
    projectSlug,
    taskListId,
    data
) => {
    const response = await api.put(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/${taskListId}`,
        data
    );

    return response.data;
};

export const deleteTaskList = async (
    workspaceSlug,
    projectSlug,
    taskListId
) => {
    const response = await api.delete(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}/task-lists/${taskListId}`
    );

    return response.data;
};
