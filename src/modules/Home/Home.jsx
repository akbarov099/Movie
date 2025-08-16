import { Header } from "../../components/Header";
import { Hero } from "./Hero";
import { Movie } from "./Movie";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationsEn from "../../i18n/translationsEn";
import translationsUz from "../../i18n/translationsUz";
import translationsRu from "../../i18n/translationsRu";

// console.log(i18n.use(initReactI18next));

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: translationsEn },
    ru: { translation: translationsRu },
    uz: { translation: translationsUz },
  },
  lng: "en",
  fallbackLng: "en",
});


export const Home = () => {
  const changeLanguage = (value) => {
    i18n.changeLanguage(value);
  };

  return (
    <>
      <Header changeLanguage={changeLanguage} />

      <main>
        <Hero />
        <Movie />
      </main>
    </>
  );
};
