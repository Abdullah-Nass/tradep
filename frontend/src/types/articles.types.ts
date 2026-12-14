import z from "zod";

export interface Article {
  _id: string;
  title: string;
  body: string;
  name: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export const ArticleSchema = () =>
  z.object({
    title: z
      .string()
      .min(1, { message: "material_form.error_required" })
      .max(200),
    body: z.string().min(1, { message: "material_form.error_required" }),
    name: z
      .string()
      .min(1, { message: "material_form.error_required" })
      .max(100),
  });

export type ArticleFormValues = z.infer<ReturnType<typeof ArticleSchema>>;
