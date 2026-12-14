import { useTranslation } from "react-i18next";
import heroImg from "../../assets/home/hero_img.webp";
import ArticlesModal from "./articles-modal";

export default function Hero() {
  const { t } = useTranslation("home");

  return (
    <section className="hero d-flex justify-content-center align-items-center py-5">
      <div className="container row flex-lg-row-reverse align-items-center py-5">
        <div className="col-10 col-sm-8 col-lg-6">
          <img
            src={heroImg}
            className="hero_img d-block mx-lg-auto img-fluid"
            alt="Bootstrap Themes"
            width="600"
            height="400"
            fetchPriority="high"
            loading="eager"
          />
        </div>
        <div className="col-lg-6 mt-3 mt-md-1">
          <h1 className="hero-title display-5 text-subtle-secondary fw-bold lh-1 mb-3">
            {t("hero_title")}
          </h1>
          <p className="lead text-subtle-secondary fw-lighter">
            {t("hero_subtitle")}
          </p>
          <div className="d-flex gap-2 justify-content-start">
            <ArticlesModal />
          </div>
        </div>
      </div>
    </section>
  );
}
