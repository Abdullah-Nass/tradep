import { Outlet } from "react-router-dom";

export default function ArticlesLayout() {
  return (
    <div className="container py-4 card my-5 shadow-lg">
      <Outlet />
    </div>
  );
}
