import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import es from "./locales/es/translation.json";
import en from "./locales/en/translation.json";
import jap from "./locales/jap/translation.json";
import pt from "./locales/pt/translation.json";
import de from "./locales/de/translation.json";

i18n
    .use(initReactI18next)
    .init({
        resources: {
            es: {
                translation: es,
            },
            en: {
                translation: en,
            },
            jap: {
                translation:jap,
            },
            pt:{
                translation:pt,
            },
            de:{
                translation:de,
            }
        },
        lng: localStorage.getItem("idioma") || "es",
        fallbackLng: "es",
        interpolation:{
            escapeValue:false
        }
    });

export default i18n;