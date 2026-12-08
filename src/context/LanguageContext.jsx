import { createContext, useContext, useEffect, useState } from "react";

import en from "../locales/en.json";
import fr from "../locales/fr.json";
import rw from "../locales/rw.json";

const translations = {
  en,
  fr,
  rw,
};

const LanguageContext = createContext(null);

function getSavedLanguage() {
  const savedLanguage = localStorage.getItem("nexa-language");

  if (savedLanguage && translations[savedLanguage]) {
    return savedLanguage;
  }

  return "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getSavedLanguage);

  useEffect(() => {
    localStorage.setItem("nexa-language", language);
  }, [language]);

  function t(key) {
    const keys = key.split(".");

    let value = translations[language];

    for (const part of keys) {
      value = value?.[part];
    }

    if (value === undefined) {
      value = translations.en;

      for (const part of keys) {
        value = value?.[part];
      }
    }

    return value ?? key;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useTranslation must be used inside a LanguageProvider"
    );
  }

  return context;
}