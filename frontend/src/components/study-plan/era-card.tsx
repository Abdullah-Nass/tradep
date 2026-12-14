import { useTranslation } from "react-i18next";
import BtnLink from "../common/btn-link";

type EraCardProps = {
  title: string;
  mandatoryLink: string;
  electiveLink: string;
};
export default function EraCard({
  title,
  mandatoryLink,
  electiveLink,
}: EraCardProps) {
  const { t } = useTranslation("courses");
  // const {t} = useTranslation("study_plan")
  return (
    <div className="col">
      <div className="bg-light  h-100 shadow-sm">
        <div className="card-body d-flex flex-column align-items-center justify-content-center p-4">
          <h5 className="card-title text-center mb-3">{title}</h5>
          <div className="d-flex flex-column gap-3 w-100">
            <BtnLink
              label={t("categories.mandatory")}
              variant="primary"
              to={mandatoryLink}
            >
              {t("categories.mandatory")}
            </BtnLink>

            <BtnLink
              label={t("categories.elective")}
              variant="primary-outline"
              to={electiveLink}
            >
              {t("categories.elective")}
            </BtnLink>
          </div>
        </div>
      </div>
    </div>
  );
}
