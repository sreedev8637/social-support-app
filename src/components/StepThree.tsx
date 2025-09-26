import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import HelpMeWrite from './HelpMeWrite'
import { getSuggestion } from '../api/openai'

export default function StepThree() {
  const { register, setValue, getValues } = useFormContext()
  const { t, i18n } = useTranslation()
  const [modal, setModal] = useState<null | 'currentFinancial' | 'employmentCircumstances' | 'reasonForApplying'>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const open = (f: any) => setModal(f)
  const close = () => setModal(null)
  const accept = (text:string) => { if (!modal) return; setValue(`situation.${modal}`, text, { shouldValidate:true }); close() }
  const fields:{ key:'currentFinancial'|'employmentCircumstances'|'reasonForApplying'; label:string }[] = [
    { key:'currentFinancial', label:t('situation.currentFinancial') },
    { key:'employmentCircumstances', label:t('situation.employmentCircumstances') },
    { key:'reasonForApplying', label:t('situation.reasonForApplying') },
  ]
  return (
    <div className="flex flex-col gap-6">
      {fields.map(f => (
        <div key={f.key} className="flex flex-col gap-2">
          <label className="text-sm">{f.label}</label>
          <textarea {...register(`situation.${f.key}`, { required:true })} className="border rounded p-3 min-h-[120px]" />
          <div><button type="button" onClick={()=>open(f.key)} className="px-3 py-1 rounded bg-gray-900 text-white">{t('helpMeWrite')}</button></div>
          <HelpMeWrite
            open={modal===f.key}
            defaultText={getValues(`situation.${f.key}`)||''}
            onClose={close}
            onAccept={accept}
            onGenerate={() => getSuggestion({
                topic: f.key,
                language: (i18n.language.startsWith('ar') ? 'ar' : 'en') as 'en'|'ar'
            })}
            />
        </div>
      ))}
    </div>
  )
}
