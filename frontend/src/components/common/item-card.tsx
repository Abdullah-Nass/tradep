import { useState } from "react";
import BtnLink from "./btn-link";
import SkeletonLine from "../skeletons/skeleton-line";
import { useTranslation } from "react-i18next";
import no_logo_group from "../../assets/common/no_logo.webp";
import no_logo_books from "../../assets/common/white-bg.jpg";

export interface ItemCardProps {
  title: string;
  isCircle: boolean;
  href?: string;
  courseCode?: string;
  hasLink?: boolean;
  src?: string;
  authors?: string[];
  width?: number | string;
}

export default function ItemCard({
  src,
  isCircle = false,
  courseCode,
  authors,
  title,
  href,
  hasLink = true,
}: ItemCardProps) {
  const { t } = useTranslation("common");
  const { t: tCourses } = useTranslation("courses");
  const alt = title.replaceAll(" ", "_");
  const authorsEdited = authors?.join(", ");
  const courseKey = `list.${courseCode}`;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const courseName = tCourses(courseKey as any);
  const [isImageLoaded, setImageLoaded] = useState(false);
  const no_logo = isCircle ? no_logo_group : no_logo_books;
  return (
    <div className="col">
      <div className="h-100 bg-light shadow-sm d-flex justify-content-center align-items-center p-4 gap-2">
        {!isImageLoaded && (
          <SkeletonLine
            width="100px"
            height={isCircle ? "100px" : "110px"}
            className={`flex-shrink-0 ${isCircle ? "rounded-circle" : "rounded-3 border border-3 border-subtle-secondary"}`}
          />
        )}
        <img
          src={src || no_logo}
          alt={alt}
          className={`flex-shrink-0 ${isCircle ? "rounded-circle" : "rounded-3 border border-3 border-subtle-secondary"} ${!isImageLoaded ? "d-none" : ""}`}
          width={100}
          height={isCircle ? 100 : 110}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          {...(isCircle ? { style: { objectFit: "cover" } } : {})}
        />
        <div className="d-flex flex-column gap-1 w-100 overflow-hidden">
          <h6
            className="fw-bold text-center text-truncate"
            title={title}
            dir="auto"
          >
            {title}
          </h6>
          {authors && (
            <div className="text-inverse text-truncate" title={authorsEdited}>
              {authorsEdited}
            </div>
          )}

          {courseCode && (
            <div
              className="text-subtle-primary text-subtle-primary text-truncate"
              title={hasLink ? courseName : courseCode}
            >
              {hasLink ? courseName : courseCode}
            </div>
          )}
          {hasLink && (
            <BtnLink label={t("actions.visit")} href={href}>
              {t("actions.visit")}
            </BtnLink>
          )}
        </div>
      </div>
    </div>
  );
}
