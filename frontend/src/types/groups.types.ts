import z from "zod";

export interface Group {
  _id: string;
  link: string;
  name: string;
  category: string;
  courseCode: string;
}

export type GroupCategory = "mandatory" | "elective";

export const GroupSchema = () =>
  z.object({
    name: z.string().min(1, { message: "material_form.error_required" }),
    category: z.string().min(1, { message: "material_form.error_required" }),
    courseCode: z
      .string()
      .min(1, { message: "material_form.error_select_course" }),
    link: z
      .string()
      .min(1, { message: "material_form.error_required" })
      .url({ message: "material_form.error_invalid_url" }),
  });

export type GroupFormValues = z.infer<ReturnType<typeof GroupSchema>>;