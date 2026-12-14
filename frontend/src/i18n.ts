import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import "i18next";

import enCommon from "./locales/en/common.json";
import arCommon from "./locales/ar/common.json";
import enDashboard from "./locales/en/dashboard.json";
import arDashboard from "./locales/ar/dashboard.json";
import enHome from "./locales/en/home.json";
import arHome from "./locales/ar/home.json";
import enCourses from "./locales/en/courses.json";
import arCourses from "./locales/ar/courses.json";
import enStudyPlan from "./locales/en/study_plan.json";
import arStudyPlan from "./locales/ar/study_plan.json";
import enArticles from "./locales/en/articles.json";
import arArticles from "./locales/ar/articles.json";
import enFaculty from "./locales/en/faculty.json";
import arFaculty from "./locales/ar/faculty.json";
import enMetadata from "./locales/en/metadata.json";
import arMetadata from "./locales/ar/metadata.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: {
      common: typeof enCommon;
      dashboard: typeof enDashboard;
      home: typeof enHome;
      courses: typeof enCourses;
      study_plan: typeof enStudyPlan;
      articles: typeof enArticles;
      faculty: typeof enFaculty;
      metadata: typeof enMetadata;
    };
  }
}

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;
  document.documentElement.dir = language.startsWith("ar") ? "rtl" : "ltr";
});

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
  resources: {
    en: {
      common: enCommon,
      dashboard: enDashboard,
      home: enHome,
      courses: enCourses,
      study_plan: enStudyPlan,
      articles: enArticles,
      faculty: enFaculty,
      metadata: enMetadata,
    },
    ar: {
      common: arCommon,
      dashboard: arDashboard,
      home: arHome,
      courses: arCourses,
      study_plan: arStudyPlan,
      articles: arArticles,
      faculty: arFaculty,
      metadata: arMetadata,
    },
  },
  fallbackLng: "ar",
  supportedLngs: ["en", "ar"],
  defaultNS: "common",
  detection: {
    order: ["localStorage", "navigator"],
    caches: ["localStorage"],
  },
  interpolation: {
    escapeValue: false,
  },
})
  .then(() => {
    const language = i18n.resolvedLanguage ?? i18n.language;
    document.documentElement.lang = language;
    document.documentElement.dir = language.startsWith("ar") ? "rtl" : "ltr";
  });

export default i18n;
