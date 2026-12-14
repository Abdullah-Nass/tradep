import { useSearchParams } from "react-router-dom";
import DashboardSidebar from "../components/dashboard/sidebar";
import AdminContent from "../components/dashboard/admin-content";

const DEFAULT_CATEGORY: "material" | "groups" | "articles" = "material";

function resolveCategory(raw: string | null): "material" | "groups" | "articles" {
  return raw === "material" || raw === "groups" || raw === "articles" ? raw : DEFAULT_CATEGORY;
}

export default function DashboardPage() {
  const [searchParams] = useSearchParams();
  const category = resolveCategory(searchParams.get("category"));

  return (
    <div className="d-flex">
      <DashboardSidebar category={category} />
      <AdminContent category={category} />
    </div>
  );
}
