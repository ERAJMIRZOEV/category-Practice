import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ru from "./locales/ru";
import en from "./locales/en";
import tj from "./locales/tj";

const savedLang = localStorage.getItem("lang") || "ru";

const resources = {
  ru: {
    translation: ru,
  },
  en: {
    translation: en,
  },
  tj: {
    translation: tj,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLang,
    fallbackLng: "ru",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;