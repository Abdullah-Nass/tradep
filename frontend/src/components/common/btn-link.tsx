import { Link } from "react-router-dom";
import Button from "../ui/button";
import type { BtnLinkProps } from "../../types/common.types";

export default function BtnLink({
  label,
  to,
  href,
  fit = false,
  variant = "primary-outline",
  download,
  children,
  ...props
}: BtnLinkProps) {
  const btnWidth = fit ? "w-fit" : "w-100";

  if (!to || href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-auto ${btnWidth}`}
        download={download}
      >
        <Button variant={variant} aria-label={label} fit={fit} {...props}>
          {children}
        </Button>
      </a>
    );
  }
  return (
    <Link to={to} className={`mt-auto ${btnWidth}`}>
      <Button
        variant={variant}
        className={btnWidth}
        aria-label={label}
        {...props}
      >
        {children}
      </Button>
    </Link>
  );
}
