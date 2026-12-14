import Navbar from "../navbar";
import { Outlet } from "react-router-dom";
import Footer from "../footer";
import { usePageMeta } from "../../hooks/use-page-meta";

export default function MainLayout() {
  usePageMeta();
  return (
    <main className="bg-accent">
      <Navbar />
      <Outlet />
      <Footer />
    </main>
  );
}
