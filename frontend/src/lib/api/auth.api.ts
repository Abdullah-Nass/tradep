import type { UserProfile } from "../../types/auth.types";
import { api } from "../axios";

export const authApi = {
  getMe: async (): Promise<UserProfile> => {
    const { data } = await api.get<{
      success: boolean;
      data: UserProfile;
    }>("/auth/me");

    return data.data;
  },
};
