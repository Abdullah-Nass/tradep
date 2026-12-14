import { Github, Linkedin } from "react-bootstrap-icons";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation("common");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light py-4 border-top">
      <div className="container">
        <div className="row align-items-center justify-content-center">
          <div className="col-md-6 mb-3 mb-md-0 text-center">
            <p className="mb-0 text-muted">
              {t("author")} &copy; {currentYear}
            </p>
          </div>

          <div className=" col-md-6  mb-3 mb-md-0 text-center">
            <div className="d-flex justify-content-center gap-3">
              <a
                href="https://www.linkedin.com/in/abdullah-naser-556537348/"
                className="text-dark text-decoration-none"
                title="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/Abdullah-Nass"
                className="text-dark text-decoration-none"
                title="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
