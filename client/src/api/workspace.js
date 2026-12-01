import api from "./axios";

export const getWorkspaces = async (page = 1) => {
    const response = await api.get("/workspaces", {
        params: {
            page,
        },
    });

    return response.data;
};

export const createWorkspace = async (data) => {
    const response = await api.post("/workspaces", data);

    return response.data;
};

export const updateWorkspace = async (slug, data) => {
    const response = await api.put(`/workspaces/${slug}`, data);

    return response.data;
};

export const deleteWorkspace = async (slug) => {
    const response = await api.delete(`/workspaces/${slug}`);

    return response.data;
};

export const getWorkspace = async (slug) => {
    const response = await api.get(`/workspaces/${slug}`);

    return response.data;
};
