import React from "react";
import Button from "../ui/button";
import { Modal } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import type { ButtonProps } from "../../types/common.types";

interface CustomModalProps {
  trigger: React.ReactElement<ButtonProps>;
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
  confirmButton: React.ReactElement<ButtonProps>;
}

export const CustomModal = ({
  trigger,
  open,
  setOpen,
  title,
  children,
  confirmButton,
}: CustomModalProps) => {
  const { t } = useTranslation("common");

  return (
    <>
      {trigger}
      <Modal show={open} onHide={() => setOpen(false)} centered scrollable>
        <Modal.Header
          closeButton={false}
          className="d-flex flex-row justify-content-between"
        >
          <Modal.Title>{title}</Modal.Title>
          <button
            type="button"
            className="btn-close m-0"
            aria-label={t("actions.close")}
            onClick={() => setOpen(false)}
            title={t("actions.close")}
          />
        </Modal.Header>
        <Modal.Body>{children}</Modal.Body>

        <Modal.Footer>
          <Button fit variant="ghost" onClick={() => setOpen(false)}>
            {t("actions.cancel")}
          </Button>
          {confirmButton}
        </Modal.Footer>
      </Modal>
    </>
  );
};
