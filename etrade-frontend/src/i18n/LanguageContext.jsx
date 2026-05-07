import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { SUPPORTED_LANGUAGES, translations } from "./translations"

const LanguageContext = createContext(null)

function getNestedValue(dictionary, key) {
    return dictionary?.[key]
}

function interpolate(text, params = {}) {
    return Object.entries(params).reduce((result, [key, value]) => {
        return result.replaceAll(`{{${key}}}`, String(value))
    }, text)
}

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(() => {
        const saved = localStorage.getItem("etrade_language")
        return SUPPORTED_LANGUAGES.includes(saved) ? saved : "FR"
    })

    useEffect(() => {
        localStorage.setItem("etrade_language", language)
        document.documentElement.lang = language.toLowerCase()
        document.documentElement.dataset.language = language
    }, [language])

    const setLanguage = (newLanguage) => {
        if (!SUPPORTED_LANGUAGES.includes(newLanguage)) return
        setLanguageState(newLanguage)
    }

    const value = useMemo(() => {
        const t = (key, params = {}) => {
            const currentDictionary = translations[language] || translations.FR
            const fallbackDictionary = translations.FR

            const text =
                getNestedValue(currentDictionary, key) ||
                getNestedValue(fallbackDictionary, key) ||
                key

            return interpolate(text, params)
        }

        const locale =
            language === "EN"
                ? "en-US"
                : language === "AR"
                    ? "ar-MA"
                    : "fr-FR"

        return {
            language,
            setLanguage,
            t,
            locale,
            isArabic: language === "AR",
        }
    }, [language])

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)

    if (!context) {
        throw new Error("useLanguage must be used inside LanguageProvider")
    }

    return context
}