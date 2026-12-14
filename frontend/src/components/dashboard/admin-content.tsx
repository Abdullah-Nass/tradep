import type { DashboardCategory } from "./sidebar";
import MaterialContainer from "./material-container";
import GroupsContainer from "./groups-container";
import ArticlesContainer from "./articles-container";

interface AdminContentProps {
  category: DashboardCategory;
}

export default function AdminContent({ category }: AdminContentProps) {
  if (category === "material") return <MaterialContainer />;
  if (category === "articles") return <ArticlesContainer />;
  return <GroupsContainer />;
}
