import type { ButtonProps } from "../../types/common.types";

export default function Button({
  variant,
  className,
  children,
  fit,
  ...props
}: ButtonProps) {
  const btnWidth = fit ? "w-fit" : "w-100";
  return (
    <button
      className={`btn rounded-3 btn-${variant ?? "primary"} ${className ?? ""} ${btnWidth}`}
      {...props}
    >
      {children}
    </button>
  );
}
