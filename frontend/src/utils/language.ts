import i18n from "../i18n";

export const switchLanguage = async (lng: string) => {
  await i18n.changeLanguage(lng);

  document.documentElement.dir = i18n.dir(lng);
  document.documentElement.lang = lng;
};
