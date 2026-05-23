import { Service } from "@utils";
import Config from "react-native-config";
import axios from 'axios';

export const TaskService = {
  getAllTasks: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    category?: string;
    project?: string;
    completed?: boolean;
    sort?: string;
  }): Promise<any> => {
    try {
      const response = await Service.get(Config.TASKS! || "tasks", { params });
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getTaskById: async (id: string): Promise<any> => {
    try {
      const response = await Service.get(`${Config.TASKS! || "tasks"}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  createTask: async (payload: {
    title: string;
    description?: string;
    status?: string;
    due_date?: string;
    latitude?: number;
    longitude?: number;
    category?: string | null;
    project?: string | null;
  }): Promise<any> => {
    try {
      const response = await Service.post(Config.TASKS! || "tasks", payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  updateTask: async (id: string, payload: {
    title?: string;
    description?: string;
    status?: string;
    due_date?: string;
    latitude?: number;
    longitude?: number;
    category?: string | null;
    project?: string | null;
  }): Promise<any> => {
    try {
      const response = await Service.put(`${Config.TASKS! || "tasks"}/${id}`, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  patchTaskCompleted: async (id: string, completed: boolean): Promise<any> => {
    try {
      const response = await Service.patch(`${Config.TASKS! || "tasks"}/${id}`, { completed });
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  deleteTask: async (id: string): Promise<any> => {
    try {
      const response = await Service.delete(`${Config.TASKS! || "tasks"}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getLocationName: async (latitude: number, longitude: number): Promise<any> => {
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
        {
          headers: {
            'User-Agent': 'TaskManagerApp/1.0',
          },
        }
      );
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};
