import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Form } from "react-bootstrap";
import Button from "../ui/button";
import { CustomModal } from "../common/custom-modal";
import { coursesApi } from "../../lib/api/courses.api";
import { booksApi } from "../../lib/api/books.api";
import { toast } from "sonner";
import type { Course } from "../../types/courses.types";
import {
  MaterialSchema,
  type MaterialFormValues,
} from "../../types/books.types";

export default function MaterialModal() {
  const { t } = useTranslation("dashboard");
  const { t: tCourses } = useTranslation("courses");
  const { t: tCommon } = useTranslation("common");
  const [open, setOpen] = useState(false);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<MaterialFormValues>({
    resolver: zodResolver(MaterialSchema()),
    defaultValues: {
      name: "",
      author: "",
      category: "",
      courseCode: "",
      link: "",
    },
  });

  const selectedCategory = useWatch({ control, name: "category" });

  const { data: courses = [], isLoading: isLoadingCourses } = useQuery({
    queryKey: ["courses", selectedCategory],
    queryFn: () => coursesApi.getCoursesByCategory(selectedCategory!),
    enabled: !!selectedCategory,
  });

  useEffect(() => {
    setValue("courseCode", "");
  }, [selectedCategory, setValue]);

  const addMutation = useMutation({
    mutationFn: (data: MaterialFormValues) => {
      const coverFile = coverInputRef.current?.files?.[0];
      return booksApi.addMaterial(data, coverFile);
    },
    onSuccess: (_, data) => {
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
      toast.success(t("material_form.success"), {
        description: data.name,
      });
      reset();
      setOpen(false);
      if (coverInputRef.current) {
        coverInputRef.current.value = "";
      }
    },
    onError: (error: unknown) => {
      toast.error(tCommon("errors.errorOccurred"), {
        description: error instanceof Error ? error.message : String(error),
      });
    },
  });

  const onSubmit = async (data: MaterialFormValues) => {
    addMutation.mutate(data);
  };

  return (
    <>
      <CustomModal
        trigger={
          <Button fit onClick={() => setOpen(true)}>
            {t("actions.add_material")}
          </Button>
        }
        open={open}
        setOpen={setOpen}
        title={t("actions.add_material")}
        confirmButton={
          <Button
            fit
            variant="primary"
            type="submit"
            form="add-material-form"
            disabled={addMutation.isPending}
          >
            {t("material_form.btn_submit")}
          </Button>
        }
      >
        <form
          id="add-material-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <Form.Group className="mb-3">
            <Form.Label>{t("material_form.title")}</Form.Label>
            <Form.Control
              {...register("name")}
              placeholder={t("material_form.placeholder_title")}
              className={errors.name ? "is-invalid" : ""}
            />
            {errors.name && (
              <Form.Control.Feedback type="invalid">
                {t(errors.name.message as never)}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{t("material_form.author")}</Form.Label>
            <Form.Control
              {...register("author")}
              placeholder={t("material_form.placeholder_author")}
            />
            <Form.Text className="text-muted">
              {t("material_form.author_hint")}
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{t("material_form.category")}</Form.Label>
            <Form.Select
              {...register("category")}
              className={errors.category ? "is-invalid" : ""}
            >
              <option value="">{t("material_form.select_category")}</option>
              <option value="mandatory">
                {tCourses("categories.mandatory")}
              </option>
              <option value="elective">
                {tCourses("categories.elective")}
              </option>
            </Form.Select>
            {errors.category && (
              <Form.Control.Feedback type="invalid">
                {t(errors.category.message as never)}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{t("material_form.course")}</Form.Label>
            <Form.Select
              {...register("courseCode")}
              disabled={!selectedCategory || isLoadingCourses}
              className={errors.courseCode ? "is-invalid" : ""}
            >
              <option value="">{t("material_form.select_course")}</option>
              {courses.map((course: Course) => (
                <option key={course._id} value={course.code}>
                  {tCourses(`list.${course.code}`, {
                    defaultValue: course.code,
                  })}
                </option>
              ))}
            </Form.Select>
            {errors.courseCode && (
              <Form.Control.Feedback type="invalid">
                {t(errors.courseCode.message as never)}
              </Form.Control.Feedback>
            )}
            {isLoadingCourses && (
              <Form.Text className="text-muted small">
                {tCommon("loading")}
              </Form.Text>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{t("material_form.link")}</Form.Label>
            <Form.Control
              type="url"
              {...register("link")}
              placeholder={t("material_form.placeholder_link")}
              className={errors.link ? "is-invalid" : ""}
            />
            {errors.link && (
              <Form.Control.Feedback type="invalid">
                {t(errors.link.message as never)}
              </Form.Control.Feedback>
            )}
            <Form.Text className="text-muted">
              {t("material_form.google_drive_hint")}
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{t("material_form.cover")}</Form.Label>
            <Form.Control type="file" accept="image/*" ref={coverInputRef} />
            <Form.Text className="text-muted">
              {t("material_form.cover_optional")}
            </Form.Text>
          </Form.Group>
        </form>
      </CustomModal>
    </>
  );
}
