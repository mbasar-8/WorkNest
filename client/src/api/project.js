import api from "./axios";

export const getProjects = async (workspaceSlug, page = 1) => {
    const response = await api.get(
        `/workspaces/${workspaceSlug}/projects`,
        {
            params: { page },
        }
    );

    return response.data;
};

export const getProject = async (workspaceSlug, projectSlug) => {
    const response = await api.get(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}`
    );

    return response.data;
};

export const createProject = async (workspaceSlug, data) => {
    const response = await api.post(
        `/workspaces/${workspaceSlug}/projects`,
        data
    );

    return response.data;
};

export const updateProject = async (workspaceSlug, projectSlug, data) => {
    const response = await api.put(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}`,
        data
    );

    return response.data;
};

export const deleteProject = async (workspaceSlug, projectSlug) => {
    const response = await api.delete(
        `/workspaces/${workspaceSlug}/projects/${projectSlug}`
    );

    return response.data;
};
