export default function PageTitle({ title }: { title: string }) {
  return (
    <div className="text-subtle-primary bg-white px-4 py-5 text-center shadow-lg">
      <div className="container py-5">
        <h1 className="hero-title display-5 fw-bold">{title}</h1>
      </div>
    </div>
  );
}
