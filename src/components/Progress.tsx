import { useTranslation } from 'react-i18next'
export default function Progress({ current, total }:{current:number; total:number}) {
  const { t } = useTranslation()
  const percent = Math.round((current/total)*100)
  return (
    <div className="w-full mb-4" aria-label="progress">
      <div className="flex justify-between text-sm mb-1">
        <div>{t('progress', { current, total })}</div><div>{percent}%</div>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-2 bg-blue-600 rounded-full" style={{ width:`${percent}%` }} />
      </div>
    </div>
  )
}
