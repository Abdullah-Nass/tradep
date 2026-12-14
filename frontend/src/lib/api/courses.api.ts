import type { Course } from "../../types/courses.types";
import { api } from "../axios";

export const coursesApi = {
  getCourses: async (): Promise<Course[]> => {
    const { data } = await api.get<{
      success: boolean;
      data: Course[];
    }>("/courses");

    return data.data;
  },

  getCoursesByCategory: async (category: string): Promise<Course[]> => {
    const { data } = await api.get<{
      success: boolean;
      data: Course[];
    }>(`/courses/category/${category}`);

    return data.data;
  },
};
