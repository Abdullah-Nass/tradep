import type { Article, ArticleFormValues } from "../../types/articles.types";
import { api } from "../axios";

export const articlesApi = {
  getAll: async (): Promise<Article[]> => {
    const { data } = await api.get<{ success: boolean; data: Article[] }>(
      "/articles",
    );
    return data.data;
  },

  create: async (article: ArticleFormValues): Promise<Article> => {
    const { data } = await api.post<{ success: boolean; data: Article }>(
      "/articles",
      article,
    );
    return data.data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/articles/${id}`);
  },
};
