import { useTranslation } from "react-i18next";
import BtnLink from "../common/btn-link";

type ArticleCardProps = {
  title: string;
  subtitle: string;
  to: string;
};

export default function ArticleCard({ title, subtitle, to }: ArticleCardProps) {
  const { t } = useTranslation("common");

  return (
    <div className="card shadow-sm col-xs-12 col-sm-6 m-3 float-item">
      <div className="card-body">
        <h5 className="card-title text-center text-primary">{title}</h5>
        <p className="line-clamp-3" title={subtitle}>
          {subtitle}
        </p>
        <BtnLink label={t("actions.read_article")} to={to}>
          {t("actions.read_article")}
        </BtnLink>
      </div>
    </div>
  );
}
