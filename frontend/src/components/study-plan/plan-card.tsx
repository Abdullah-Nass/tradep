import { Download } from "react-bootstrap-icons";
import { useTranslation } from "react-i18next";
import BtnLink from "../common/btn-link";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

type PlanCardProps = {
  fileName: string;
};
export default function PlanCard({ fileName }: PlanCardProps) {
  const { t: tCommon } = useTranslation("common");

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-6 float-item">
        <div className="card border-0 shadow-lg overflow-hidden">
          <div className="plan-image-container position-relative">
            <img
              src={`https://res.cloudinary.com/${CLOUD_NAME}/image/upload/w_800,c_limit,dpr_2,f_auto,q_auto/${fileName}`}
              alt={fileName}
              className="img-fluid w-100"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={100}
              height={60}
            />
            <div className="image-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-10"></div>
          </div>

          <div className="card-body p-4 d-flex flex-column align-items-center">
            <BtnLink
              label={tCommon("actions.download")}
              download={`/study-plan/${fileName}.pdf`}
              href={`/study-plan/${fileName}.pdf`}
              className="d-flex justify-content-center align-items-center gap-3 w-100"
            >
              <Download />
              <span>{tCommon("actions.download")}</span>
            </BtnLink>
            <small className="text-muted mt-3">
              {tCommon("actions.download_pdf")}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
