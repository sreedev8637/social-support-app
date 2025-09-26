import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

type PersonalForm = {
  personal: {
    name: string
    nationalId: string
    dob: string
    gender: string
    address: string
    city: string
    state: string
    country: string
    phone: string
    email: string
  }
}

export default function Step1Personal() {
  const { register, formState:{ errors } } = useFormContext<PersonalForm>()
  const { t } = useTranslation()

  const field = (name: keyof PersonalForm['personal'], label: string, type='text') => (
    <label className="flex flex-col gap-1">
      <span className="text-sm">{label}</span>
      <input
        type={type}
        {...register(`personal.${name}` as const, { required: t('required') as string })}
        className="border rounded p-2"
      />
      {errors.personal?.[name]?.message && (
        <span className="text-red-600 text-sm">{errors.personal[name]?.message}</span>
      )}
    </label>
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {field('name', t('personal.name'))}
      {field('nationalId', t('personal.id'))}
      <label className="flex flex-col gap-1">
        <span className="text-sm">{t('personal.dob')}</span>
        <input
          type="date"
          className="border rounded p-2"
          {...register('personal.dob', {
            required: t('required') as string,
            validate: (v: string) => {
              if (!v) return true
              const d = new Date(v)
              if (Number.isNaN(d.getTime())) return 'Invalid date'
              const today = new Date()
              today.setHours(0,0,0,0)
              const min = new Date(1900, 0, 1)
              if (d < min) return 'Date too early'
              if (d > today) return 'Date cannot be in the future'
              return true
            },
          })}
          max={new Date().toISOString().slice(0,10)}
          min="1900-01-01"
        />
        {errors.personal?.dob?.message && (
          <span className="text-red-600 text-sm">{errors.personal.dob.message}</span>
        )}
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm">{t('personal.gender')}</span>
        <select
          className="border rounded p-2 bg-white"
          defaultValue=""
          {...register('personal.gender', { required: t('required') as string })}
        >
          <option value="" disabled>Select…</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.personal?.gender?.message && (
          <span className="text-red-600 text-sm">{errors.personal.gender.message}</span>
        )}
      </label>

      {field('address', t('personal.address'))}
      {field('city', t('personal.city'))}
      {field('state', t('personal.state'))}
      {field('country', t('personal.country'))}
      {field('phone', t('personal.phone'))}

      <label className="flex flex-col gap-1">
        <span className="text-sm">{t('personal.email')}</span>
        <input
          type="email"
          className="border rounded p-2"
          {...register('personal.email', {
            required: t('required') as string,
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
              message: 'Invalid email address',
            },
          })}
        />
        {errors.personal?.email?.message && (
          <span className="text-red-600 text-sm">{errors.personal.email.message}</span>
        )}
      </label>
    </div>
  )
}
