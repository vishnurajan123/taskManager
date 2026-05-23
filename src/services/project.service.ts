import { Service } from "@utils";
import Config from "react-native-config";

export const ProjectService = {
  getAllProjects: async (): Promise<any> => {
    try {
      const response = await Service.get(Config.PROJECT! || "projects");
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getProjectById: async (id: string): Promise<any> => {
    try {
      const response = await Service.get(`${Config.PROJECT! || "projects"}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  createProject: async (payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.post(Config.PROJECT! || "projects", payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  updateProject: async (id: string, payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.put(`${Config.PROJECT! || "projects"}/${id}`, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  deleteProject: async (id: string): Promise<any> => {
    try {
      const response = await Service.delete(`${Config.PROJECT! || "projects"}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};
