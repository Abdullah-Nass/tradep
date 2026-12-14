import SkeletonLine from "./skeleton-line";

export default function ArticleCardSkeleton() {
  return (
    <div className="accordion-item">
      <h3 className="accordion-header">
        <button
          className="accordion-button collapsed"
          type="button"
          disabled
          aria-disabled="true"
        >
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 w-100">
            <div className="d-flex flex-column align-items-start">
              <SkeletonLine width="60%" height="24px" className="rounded-2" />
              <SkeletonLine width="50%" height="16px" className="rounded-1 mt-1 opacity-50" />
              <SkeletonLine width="30%" height="14px" className="rounded-1 mt-1 opacity-25" />
            </div>
            <div className="d-flex align-items-center gap-2">
              <span
                className="placeholder placeholder-glow rounded-pill"
                style={{ minWidth: "80px", minHeight: "32px" }}
              />
            </div>
          </div>
        </button>
      </h3>
      <div
        className="accordion-collapse collapse"
        style={{ minHeight: "120px" }}
      >
        <div className="accordion-body">
          <div className="prose prose-sm max-w-none">
            <SkeletonLine width="100%" />
            <SkeletonLine width="90%" />
            <SkeletonLine width="80%" />
            <SkeletonLine width="70%" />
            <SkeletonLine width="100%" />
          </div>
        </div>
      </div>
    </div>
  );
}
