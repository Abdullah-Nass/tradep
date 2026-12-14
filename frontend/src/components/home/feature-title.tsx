export default function FeatureTitle({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  return (
    <h2
      className={`text-subtle-primary pb-2 border-bottom text-center ${className}`}
    >
      {title}
    </h2>
  );
}
