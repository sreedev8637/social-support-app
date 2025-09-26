import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

export default function Step2Family() {
  const { register, formState:{ errors } } = useFormContext()
  const { t } = useTranslation()
  const field = (name:string, label:string, type='text') => (
    <label className="flex flex-col gap-1">
      <span className="text-sm">{label}</span>
      <input type={type} {...register(`family.${name}`, { required: t('required') as string })} className="border rounded p-2" />
      {errors?.family && (errors.family as Record<string, { message?: string }>)[name] && (
        <span className="text-red-600 text-sm">
          {(errors.family as Record<string, { message?: string }>)[name].message}
        </span>
      )}
    </label>
  )
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {field('maritalStatus', t('family.maritalStatus'))}
      {field('dependents', t('family.dependents'), 'number')}
      {field('employmentStatus', t('family.employmentStatus'))}
      {field('monthlyIncome', t('family.monthlyIncome'), 'number')}
      {field('housingStatus', t('family.housingStatus'))}
    </div>
  )
}
