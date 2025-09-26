import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

type Props = {
  open: boolean
  defaultText?: string
  onClose: () => void
  onAccept: (text: string) => void
  onGenerate: () => Promise<string>
}

export default function HelpMeWrite({ open, defaultText='', onClose, onAccept, onGenerate }: Props) {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [text, setText] = useState(defaultText)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open) d.showModal()
    else if (d.open) d.close()
  }, [open])

  useEffect(() => setText(defaultText), [defaultText])

  async function handleGenerate() {
    try { setLoading(true); setText(await onGenerate()) } 
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    catch (e:any) { alert(e?.message || 'AI Error') }
    finally { setLoading(false) }
  }

  return (
    <dialog ref={dialogRef} className="rounded-xl p-0 w-[min(720px,95vw)]">
      <div className="p-4" role='document'>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">{t('suggestion')}</h2>
          <button type="button" onClick={onClose} className="px-3 py-1 rounded hover:bg-gray-100" aria-label={t('cancel')!}>✕</button>
        </div>
        <div className="flex flex-col gap-3">
          <textarea className="w-full min-h-[180px] p-3 border rounded resize-y" value={text} onChange={(e)=>setText(e.target.value)} />
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={handleGenerate} disabled={loading} className="px-3 py-2 rounded border hover:bg-gray-50 disabled:opacity-60">
              {loading ? t('generating') : t('generate')}
            </button>
            <button type="button" onClick={()=>onAccept(text)} className="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">{t('accept')}</button>
            <button type="button" onClick={onClose} className="px-3 py-2 rounded border hover:bg-gray-50">{t('cancel')}</button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
