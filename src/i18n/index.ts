import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import en from './en.json'
import ar from './ar.json'

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  fallbackLng: 'en',
  detection: { order: ['querystring','localStorage','navigator'], caches: ['localStorage'] },
  interpolation: { escapeValue: false },
})

const applyDirLang = (lng: string) => {
  const html = document.documentElement
  html.setAttribute('lang', lng.startsWith('ar') ? 'ar' : 'en')
  html.setAttribute('dir', lng.startsWith('ar') ? 'rtl' : 'ltr')
}
applyDirLang(i18n.language)

export default i18n
