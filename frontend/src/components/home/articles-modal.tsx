import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Form } from "react-bootstrap";
import Button from "../ui/button";
import { CustomModal } from "../common/custom-modal";
import { articlesApi } from "../../lib/api/articles.api";
import { toast } from "sonner";
import {
  ArticleSchema,
  type ArticleFormValues,
} from "../../types/articles.types";
import { useAuth } from "../../contexts/AuthContext";
import LoginOptions from "../auth/login-options";

export default function ArticlesModal() {
  const { t } = useTranslation("home");
  const { t: tDashboard } = useTranslation("dashboard");
  const { t: tCommon } = useTranslation("common");
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { profile, loading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ArticleFormValues>({
    resolver: zodResolver(ArticleSchema()),
    defaultValues: {
      title: "",
      body: "",
      name: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: ArticleFormValues) => articlesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
      toast.success(tDashboard("articles_form.success"));
      reset();
      setOpen(false);
    },
    onError: (error: unknown) => {
      toast.error(tCommon("errors.errorOccurred"), {
        description: error instanceof Error ? error.message : String(error),
      });
    },
  });

  const onSubmit = async (data: ArticleFormValues) => {
    createMutation.mutate(data);
  };
  if (loading) return null;
  if (!profile) return <LoginOptions isSmall={false} />;
  return (
    <>
      <CustomModal
        trigger={
          <Button fit onClick={() => setOpen(true)} variant="secondary">
            {t("actions.share_article")}
          </Button>
        }
        open={open}
        setOpen={setOpen}
        title={t("actions.share_article")}
        confirmButton={
          <Button
            fit
            variant="primary"
            type="submit"
            form="share-article-form"
            disabled={createMutation.isPending}
          >
            {createMutation.isPending
              ? tCommon("actions.submitting")
              : t("actions.share_article")}
          </Button>
        }
      >
        <form
          id="share-article-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <Form.Group className="mb-3">
            <Form.Label>{tDashboard("articles_form.title")}</Form.Label>
            <Form.Control
              {...register("title")}
              placeholder={tDashboard("articles_form.placeholder_title")}
              className={errors.title ? "is-invalid" : ""}
            />
            {errors.title && (
              <Form.Control.Feedback type="invalid">
                {tDashboard(errors.title.message as never)}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{tDashboard("articles_form.body")}</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              {...register("body")}
              placeholder={tDashboard("articles_form.placeholder_body")}
              className={errors.body ? "is-invalid" : ""}
            />
            {errors.body && (
              <Form.Control.Feedback type="invalid">
                {tDashboard(errors.body.message as never)}
              </Form.Control.Feedback>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{tDashboard("articles_form.name")}</Form.Label>
            <Form.Control
              {...register("name")}
              placeholder={tDashboard("articles_form.placeholder_name")}
              className={errors.name ? "is-invalid" : ""}
            />
            {errors.name && (
              <Form.Control.Feedback type="invalid">
                {tDashboard(errors.name.message as never)}
              </Form.Control.Feedback>
            )}
            <Form.Text className="text-muted">
              {tDashboard("articles_form.name_hint")}
            </Form.Text>
          </Form.Group>
        </form>
      </CustomModal>
    </>
  );
}
