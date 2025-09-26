import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import StepOne from './StepOne'
import StepTwo from './StepTwo'
import StepThree from './StepThree'
import StepProgress from './Progress'
import { useFormData, clearFormData } from './../hooks/useLocalStorage'
import { submitApplication } from './../api/submit'
import type { FormData } from '../types'

const TOTAL_STEPS = 3
const defaults: FormData = {
  step: 1,
  personal: { 
    name:'', 
    nationalId:'', 
    dob:'', 
    gender:'', 
    address:'', 
    city:'', 
    state:'', 
    country:'', 
    phone:'', 
    email:'' 
  },
  family: { 
    maritalStatus:'', 
    dependents:0, 
    employmentStatus:'', 
    monthlyIncome:0, 
    housingStatus:'' 
  },
  situation: { 
    currentFinancial:'', 
    employmentCircumstances:'', 
    reasonForApplying:'' 
  }
}

export default function ApplicationForm() {
  const { t } = useTranslation()
  const methods = useForm<FormData>({ defaultValues: defaults, mode: 'onBlur' })
  const step = methods.watch('step')
  const values = methods.watch(); 
  const [submitting, setSubmitting] = useState(false)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  useFormData(values, (data: any) => methods.reset(data));

  const next = () => { if (step < TOTAL_STEPS) methods.setValue('step', step + 1) }
  const back = () => { if (step > 1) methods.setValue('step', step - 1) }

  const onSubmit = methods.handleSubmit(async (data) => {
    try {
      setSubmitting(true)
      const res = await submitApplication(data)
      if (res.ok) {
        clearFormData()
        alert('Application submitted successfully!')
        methods.reset(defaults)
      }
    } catch (e) {
      alert('Submission failed: ' + (e || 'unknown error'))
    } finally {
      setSubmitting(false)
    }
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} aria-labelledby="form-title" className="space-y-4">
        <h2 id="form-title" className="sr-only">{t('appTitle')}</h2>

        <StepProgress current={step} total={TOTAL_STEPS} />

        <div role="group" aria-roledescription="form step">
          {step === 1 && <StepOne />}
          {step === 2 && <StepTwo />}
          {step === 3 && <StepThree />}
        </div>

        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={back}
            disabled={step === 1}
            className="px-4 py-2 rounded border hover:bg-gray-50 disabled:opacity-50"
          >
            {t('back')}
          </button>

          {step < TOTAL_STEPS ? (
            <button
              type="button"
              onClick={next}
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              {t('next')}
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 disabled:opacity-60"
            >
              {t('submit')}
            </button>
          )}
        </div>
      </form>
    </FormProvider>
  )
}
