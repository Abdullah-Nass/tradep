import type {
  Book,
  // CreateBookInput,
  MaterialFormValues,
} from "../../types/books.types";
import { api } from "../axios";

export const booksApi = {
  getAll: async (): Promise<Book[]> => {
    const { data } = await api.get<{ success: boolean; data: Book[] }>(
      "/books",
    );
    return data.data;
  },

  getByCategory: async (category: string): Promise<Book[]> => {
    const { data } = await api.get<{ success: boolean; data: Book[] }>(
      `/books/${category}`,
    );
    return data.data;
  },

  addMaterial: async (
    input: MaterialFormValues,
    coverFile?: File,
  ): Promise<Book> => {
    const authors = input.author
      ? input.author
          .split("&")
          .map((name) => name.trim())
          .filter(Boolean)
      : [];

    const formData = new FormData();
    formData.append("courseCode", input.courseCode);
    formData.append("category", input.category);
    formData.append("name", input.name);
    formData.append("link", input.link);
    for (const author of authors) {
      formData.append("authors", author);
    }
    if (coverFile) {
      formData.append("image", coverFile);
    }

    const { data } = await api.post<Book>("/books", formData);
    return data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/books/${id}`);
  },
};
