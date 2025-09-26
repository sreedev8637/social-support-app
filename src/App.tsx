import { useTranslation } from 'react-i18next'
import LanguageToggle from './components/LanguageToggle'

import ApplicationForm from './components/ApplicationForm'

export default function App() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 bg-white border-b">
        <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">{t('appTitle')}</h1>
          <LanguageToggle />
        </div>
      </header>

      <main className="mx-auto max-w-4xl p-4">
        <ApplicationForm />
      </main>
    </div>
  )
}
