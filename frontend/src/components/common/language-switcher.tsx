import { useTranslation } from "react-i18next";
import { switchLanguage } from "../../utils/language";
import arFlag from "../../assets/navbar/arabic.svg";
import enFlag from "../../assets/navbar/eng.svg";
import Button from "../ui/button";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation("common");

  const handelLanguage = async (lang: string) => {
    await switchLanguage(lang);
  };
  if (i18n.language === "en")
    return (
      <Button
        variant="ghost"
        className="p-0"
        onClick={() => handelLanguage("ar")}
      >
        <img src={arFlag} alt={t("flags.ar")} loading="lazy" width={25} />
      </Button>
    );

  return (
    <Button
      variant="ghost"
      className="p-0"
      onClick={() => handelLanguage("en")}
    >
      <img src={enFlag} alt={t("flags.en")} loading="lazy" width={25} />
    </Button>
  );
}
