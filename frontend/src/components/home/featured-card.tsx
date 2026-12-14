import type { BtnLinkProps } from "../../types/common.types";
import BtnLink from "../common/btn-link";

type FeaturedCardProps = BtnLinkProps & {
  iconSrc: string;
  iconAlt: string;
  title: string;
  description: string;
};

export function FeaturedCard({
  iconSrc,
  iconAlt,
  title,
  description,
  label,
  to,
  href,
}: FeaturedCardProps) {
  return (
    <div className="float-item col d-flex flex-column gap-2">
      <div className="feature-icon-small d-inline-flex align-items-center justify-content-start fs-4 rounded-3">
        <img src={iconSrc} alt={iconAlt} width={50} height={50} />
      </div>

      <h4 className="fw-semibold mb-0 text-primary">{title}</h4>

      <p className="text-body-secondary">{description}</p>

      <BtnLink label={label} to={to} href={href}>
        {label}
      </BtnLink>
    </div>
  );
}
