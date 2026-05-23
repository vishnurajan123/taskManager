import { Service } from "@utils";
import Config from "react-native-config";

export const CategoryService = {
  getAllCategories: async (): Promise<any> => {
    try {
      const response = await Service.get(Config.CATEGORY! || "categories");
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  getCategoryById: async (id: string): Promise<any> => {
    try {
      const response = await Service.get(`${Config.CATEGORY! || "categories"}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  createCategory: async (payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.post(Config.CATEGORY! || "categories", payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  updateCategory: async (id: string, payload: { name: string; description?: string }): Promise<any> => {
    try {
      const response = await Service.put(`${Config.CATEGORY! || "categories"}/${id}`, payload);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },

  deleteCategory: async (id: string): Promise<any> => {
    try {
      const response = await Service.delete(`${Config.CATEGORY! || "categories"}/${id}`);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  },
};
