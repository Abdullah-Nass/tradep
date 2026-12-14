import type { Group } from "../../types/groups.types";
import type { GroupFormValues } from "../../types/groups.types";
import { api } from "../axios";

export const groupsApi = {
  getAll: async (): Promise<Group[]> => {
    const { data } = await api.get<{
      success: boolean;
      data: Group[];
    }>("/groups");
    return data.data;
  },

  getByCategory: async (category: string): Promise<Group[]> => {
    const { data } = await api.get<{
      success: boolean;
      data: Group[];
    }>(`/groups/${category}`);
    return data.data;
  },

  addGroup: async (input: GroupFormValues): Promise<Group> => {
    const { data } = await api.post<Group>("/groups", input);
    return data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/groups/${id}`);
  },
};
