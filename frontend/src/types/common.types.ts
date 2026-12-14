import type React from "react";

export type ButtonVariants =
  | "primary"
  | "primary-outline"
  | "secondary"
  | "secondary-outline"
  | "ghost"
  | "ghost-danger"
  | "danger";
export type ButtonProps = React.ComponentProps<"button"> & {
  variant?: ButtonVariants;
  fit?: boolean;
};

export type BtnLinkProps = ButtonProps & {
  label: string;
  download?: string;
  to?: string;
  href?: string;
};
