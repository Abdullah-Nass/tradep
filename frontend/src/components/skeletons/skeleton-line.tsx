type SkeletonLineProps = {
  width: string;
  className?: string;
  height?: string;
};

export default function SkeletonLine({
  width,
  height,
  className,
}: SkeletonLineProps) {
  return (
    <p className="placeholder-glow" style={{ margin: 0 }}>
      <span
        className={`placeholder rounded-1 ${className}`}
        style={{ minWidth: width, minHeight: height }}
      />
    </p>
  );
}
