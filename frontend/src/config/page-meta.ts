export interface PageMeta {
  titleKey: string;
  descriptionKey?: string;
  ogImage?: string;
}

// Category-specific metadata maps
export const booksCategoryMeta: Record<string, PageMeta> = {
  mandatory: {
    titleKey: "metadata:categories.mandatory_books",
    descriptionKey: "metadata:categories.mandatory_books_desc",
  },
  elective: {
    titleKey: "metadata:categories.elective_books",
    descriptionKey: "metadata:categories.elective_books_desc",
  },
  tenses_rule: {
    titleKey: "metadata:categories.tenses_rule_books",
    descriptionKey: "metadata:categories.tenses_rule_desc",
  },
};

export const groupsCategoryMeta: Record<string, PageMeta> = {
  mandatory: {
    titleKey: "metadata:categories.mandatory_groups",
    descriptionKey: "metadata:categories.mandatory_groups_desc",
  },
  elective: {
    titleKey: "metadata:categories.elective_groups",
    descriptionKey: "metadata:categories.elective_groups_desc",
  },
};

// Study plan era+category specific metadata
export const studyPlanEraCategoryMeta: Record<string, Record<string, PageMeta>> = {
  pre_2023: {
    mandatory: {
      titleKey: "metadata:study_plan.pre_2023.mandatory_title",
      descriptionKey: "metadata:study_plan.pre_2023.mandatory_desc",
    },
    elective: {
      titleKey: "metadata:study_plan.pre_2023.elective_title",
      descriptionKey: "metadata:study_plan.pre_2023.elective_desc",
    },
  },
  post_2023: {
    mandatory: {
      titleKey: "metadata:study_plan.post_2023.mandatory_title",
      descriptionKey: "metadata:study_plan.post_2023.mandatory_desc",
    },
    elective: {
      titleKey: "metadata:study_plan.post_2023.elective_title",
      descriptionKey: "metadata:study_plan.post_2023.elective_desc",
    },
  },
};

export const pageMetaMap: Record<string, PageMeta> = {
  "/": { titleKey: "metadata:home.title", descriptionKey: "metadata:home.description" },
  "/about": { titleKey: "metadata:faculty.about_title", descriptionKey: "metadata:faculty.about_description" },
  "/faculty": { titleKey: "metadata:faculty.title", descriptionKey: "metadata:faculty.description" },
  "/study_plan": { titleKey: "metadata:study_plan.title", descriptionKey: "metadata:study_plan.description" },
  "/study_plan/:era/:category": { titleKey: "metadata:study_plan.view_title", descriptionKey: "metadata:study_plan.view_description" },
  "/books/:category": { titleKey: "metadata:categories.mandatory_books", descriptionKey: "metadata:categories.mandatory_books_desc" },
  "/groups/:category": { titleKey: "metadata:categories.mandatory_groups", descriptionKey: "metadata:categories.mandatory_groups_desc" },
  "/articles/semantics_pragmatics": { titleKey: "metadata:articles.semantics.title", descriptionKey: "metadata:articles.semantics.description" },
  "/articles/morpheme_lexeme": { titleKey: "metadata:articles.morphemes.title", descriptionKey: "metadata:articles.morphemes.description" },
  "/dashboard": { titleKey: "metadata:dashboard.title", descriptionKey: "metadata:dashboard.description" },
  "/login": { titleKey: "metadata:auth.title", descriptionKey: "metadata:auth.subtitle" },
  "/signup": { titleKey: "metadata:auth.signup_title", descriptionKey: "metadata:auth.signup_subtitle" },
  "*": { titleKey: "metadata:errors.not_found_title", descriptionKey: "metadata:errors.not_found_desc" },
};

export function getPageMeta(pathname: string): PageMeta {
  // Check for study plan era+category specific metadata
  const studyPlanMatch = pathname.match(/^\/study_plan\/([^/]+)\/([^/]+)$/);
  if (studyPlanMatch) {
    const era = studyPlanMatch[1];
    const category = studyPlanMatch[2];
    return studyPlanEraCategoryMeta[era]?.[category] || pageMetaMap["/study_plan/:era/:category"];
  }

  // Check for category-specific metadata first
  const booksMatch = pathname.match(/^\/books\/([^/]+)$/);
  if (booksMatch) {
    const category = booksMatch[1];
    return booksCategoryMeta[category] || pageMetaMap["/books/:category"];
  }

  const groupsMatch = pathname.match(/^\/groups\/([^/]+)$/);
  if (groupsMatch) {
    const category = groupsMatch[1];
    return groupsCategoryMeta[category] || pageMetaMap["/groups/:category"];
  }

  // Fall back to route-level matching
  const matchedKey = Object.keys(pageMetaMap).find((key) => {
    if (key === "*") return false;
    if (key.includes(":")) return false; // Skip dynamic routes (handled above)
    const regex = new RegExp(`^${key.replace(/:[^/]+/g, "[^/]+")}$`);
    return regex.test(pathname);
  }) || "*";

  return pageMetaMap[matchedKey];
}