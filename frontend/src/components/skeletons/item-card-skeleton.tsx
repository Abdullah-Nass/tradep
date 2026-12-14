import SkeletonLine from "./skeleton-line";

export interface ItemCardSkeletonProps {
  isCircle?: boolean;
}

export default function ItemCardSkeleton({
  isCircle = false,
}: ItemCardSkeletonProps) {
  return (
    <div className="col">
      <div className="h-100 bg-light shadow-sm d-flex justify-content-center align-items-center p-4 gap-2">
        <span
          className={`placeholder placeholder-glow flex-shrink-0 ${isCircle ? "rounded-circle" : "rounded-3 border border-3 border-subtle-secondary"}`}
          style={{
            width: 100,
            height: isCircle ? 100 : 110,
            display: "inline-block",
          }}
        />
        <div className="d-flex flex-column gap-1 w-100 overflow-hidden">
          <SkeletonLine width="100%" />
          <SkeletonLine width="70%" />
          <SkeletonLine width="60%" />
          <SkeletonLine width="100%" height="30px" className="rounded-3" />
        </div>
      </div>
    </div>
  );
}
