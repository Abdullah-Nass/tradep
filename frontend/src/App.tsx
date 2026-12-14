import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/layouts/main-layout";
import AuthLayout from "./components/layouts/auth-layout";
import LoginPage from "./pages/login-page";
import SignupPage from "./pages/signup-page";
import HomePage from "./pages/home-page";
import BooksPage from "./pages/books-page";
import NotFoundPage from "./pages/not-found-page";
import GroupsPage from "./pages/groups-page";
import ArticlesLayout from "./components/layouts/articles-layout";
import SemanticsPage from "./pages/semantics-page";
import MorphemesPage from "./pages/morphemes-page";
import ScrollToTop from "./components/scroll-to-top";
import AboutPage from "./pages/about-page";
import StudyPlanPage from "./pages/study-plan-page";
import ViewPlanPage from "./pages/view-plan-page";
import FacultyPage from "./pages/faculty-page";
import AdminLayout from "./components/layouts/admin-layout";
import DashboardPage from "./pages/dashboard-page";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function App() {
  return (
    <>
      <link
        rel="preconnect"
        href="https://res.cloudinary.com"
        crossOrigin="anonymous"
      />
      <ScrollToTop />
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/faculty" element={<FacultyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/study_plan" element={<StudyPlanPage />} />
          <Route path="/study_plan/:era/:category" element={<ViewPlanPage />} />
          <Route path="/books/:category" element={<BooksPage />} />
          <Route path="/groups/:category" element={<GroupsPage />} />
          <Route path="/articles" element={<ArticlesLayout />}>
            <Route path="semantics_pragmatics" element={<SemanticsPage />} />
            <Route path="morpheme_lexeme" element={<MorphemesPage />} />
          </Route>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  );
}
