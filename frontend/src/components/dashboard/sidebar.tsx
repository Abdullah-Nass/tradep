import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { Book, People, List, FileText } from "react-bootstrap-icons";
import Button from "../ui/button";

export type DashboardCategory = "material" | "groups" | "articles";

const DEFAULT_CATEGORY: DashboardCategory = "material";

function isDashboardCategory(value: string | null): value is DashboardCategory {
  return value === "material" || value === "groups" || value === "articles";
}

interface DashboardSidebarItem {
  key: DashboardCategory;
  label: string;
  icon: React.ReactElement;
}

interface DashboardSidebarProps {
  category?: DashboardCategory;
}

export default function DashboardSidebar({
  category: categoryProp,
}: DashboardSidebarProps) {
  const { t } = useTranslation("dashboard");
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const resolved = categoryProp ?? searchParams.get("category") ?? null;
  const category = isDashboardCategory(resolved) ? resolved : DEFAULT_CATEGORY;

  const selectCategory = (next: DashboardCategory) => {
    setSearchParams((prev) => {
      prev.set("category", next);
      return prev;
    });
  };

  const items: DashboardSidebarItem[] = [
    {
      key: "material",
      label: t("manage_material"),
      icon: <Book size={20} />,
    },
    {
      key: "groups",
      label: t("manage_groups"),
      icon: <People size={20} />,
    },
    {
      key: "articles",
      label: t("manage_articles"),
      icon: <FileText size={20} />,
    },
  ];

  return (
    <aside
      className="bg-white shadow-sm p-2 flex-shrink-0"
      aria-label={t("title")}
      style={{
        width: isOpen ? 250 : 72,
        position: "sticky",
        top: 0,
        height: "100vh",
        overflow: "hidden",
        transition: "width 0.2s ease",
      }}
    >
      <div
        className={`d-flex align-items-center p-2 border-bottom ${
          isOpen ? "justify-content-between" : "justify-content-center"
        }`}
      >
        {isOpen && (
          <h2 className="h5 fw-bold text-primary mb-0 text-truncate">
            {t("title")}
          </h2>
        )}
        <Button
          fit={true}
          variant="ghost"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <List size={26} />
        </Button>
      </div>

      <ul
        onMouseOver={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="nav flex-column gap-2 mt-2 h-100"
      >
        {items.map((item) => {
          const active = category === item.key;
          return (
            <li key={item.key} className="nav-item">
              <Button
                fit={false}
                aria-pressed={active}
                title={isOpen ? undefined : item.label}
                onClick={() => selectCategory(item.key)}
                className={`d-flex align-items-center gap-2 ${
                  isOpen ? "" : "justify-content-center"
                }`}
                variant={active ? "primary" : "ghost"}
              >
                {item.icon}
                {isOpen && <span className="text-truncate">{item.label}</span>}
              </Button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
