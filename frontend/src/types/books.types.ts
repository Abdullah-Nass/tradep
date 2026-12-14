import z from "zod";

export type BookCategory = "mandatory" | "elective" | "tenses_rule";

export interface Book {
  _id: string;
  courseCode: string;
  category: BookCategory;
  name: string;
  authors?: string[];
  link: string;
  image?: string;
}

export type CreateBookInput = Omit<Book, "_id">;

export const MaterialSchema = () =>
  z.object({
    name: z.string().min(1, { message: "material_form.error_required" }),
    author: z.string().optional(),
    category: z.string().min(1, { message: "material_form.error_required" }),
    courseCode: z
      .string()
      .min(1, { message: "material_form.error_select_course" }),
    link: z.string().min(1, { message: "material_form.error_required" }),
  });

export type MaterialFormValues = z.infer<ReturnType<typeof MaterialSchema>>;
