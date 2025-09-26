import { useTranslation } from 'react-i18next'

export default function LanguageToggle() {
  const { i18n, t } = useTranslation()
  const current = i18n.language.startsWith('ar') ? 'ar' : 'en'
  const change = (lng:'en'|'ar') => {
    i18n.changeLanguage(lng)
    const html = document.getElementById('html-root')
    if (html) html.setAttribute('dir', lng === 'ar' ? 'rtl' : 'ltr')
  }
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">{t('language')}</span>
      <button aria-pressed={current==='en'} onClick={()=>change('en')}
        className={`px-2 py-1 rounded border ${current==='en'?'bg-blue-600 text-white':'bg-white'}`}>{t('english')}</button>
      <button aria-pressed={current==='ar'} onClick={()=>change('ar')}
        className={`px-2 py-1 rounded border ${current==='ar'?'bg-blue-600 text-white':'bg-white'}`}>{t('arabic')}</button>
    </div>
  )
}
