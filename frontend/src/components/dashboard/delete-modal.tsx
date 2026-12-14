import { useState } from "react";
import { CustomModal } from "../common/custom-modal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { booksApi } from "../../lib/api/books.api";
import { groupsApi } from "../../lib/api/groups.api";
import { articlesApi } from "../../lib/api/articles.api";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import Button from "../ui/button";
import { Trash3 } from "react-bootstrap-icons";

type DeleteProps = {
  id: string;
  resource: string;
};

export default function DeleteModal({ id, resource }: DeleteProps) {
  const { t } = useTranslation("dashboard");
  const [open, setOpen] = useState<boolean>(false);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (resource === "books") {
        await booksApi.remove(id);
      } else if (resource === "groups") {
        await groupsApi.remove(id);
      } else if (resource === "articles") {
        await articlesApi.remove(id);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [resource] });
      setOpen(false);
      toast.success(t("toast.deleted"));
    },
    onError: (error: unknown) => {
      toast.error(t("toast.delete_failed"), {
        description: error instanceof Error ? error.message : String(error),
      });
    },
  });
  return (
    <CustomModal
      title={t("actions.delete")}
      trigger={
        <Button
          variant="ghost-danger"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
          disabled={deleteMutation.isPending}
          aria-label={t("actions.delete")}
          className="d-flex gap-2 align-items-center justify-content-center"
        >
          <Trash3 size={16} />
          {t("actions.delete")}
        </Button>
      }
      open={open}
      setOpen={setOpen}
      confirmButton={
        <Button
          fit
          variant="danger"
          onClick={() => deleteMutation.mutate(id)}
          disabled={deleteMutation.isPending}
          aria-label={t("actions.delete")}
        >
          {t("actions.delete")}
        </Button>
      }
    >
      <div className="text-body-secondary">{t("confirm.delete")}</div>
    </CustomModal>
  );
}
