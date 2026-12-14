import type { UserProfile } from "../../types/auth.types";
import { api } from "../axios";

export const authApi = {
  getMe: async (token: string): Promise<UserProfile> => {
    const { data } = await api.get<{
      success: boolean;
      data: UserProfile;
    }>("/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return data.data;
  },
};
