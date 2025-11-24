import { useState } from 'react'
import { Loader2, CheckCircle2, AlertTriangle } from 'lucide-react'
import { ApplicationsAPI } from '../lib/api'
import type { ApplicationPayload } from '../types'

const initialState: ApplicationPayload = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  experienceYears: '',
  equipmentType: '',
  preferredFreight: '',
  homeBase: '',
  message: ''
}

export function ApplicationForm() {
  const [form, setForm] = useState<ApplicationPayload>(initialState)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  const handleChange = (key: keyof ApplicationPayload) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const resetForm = () => setForm(initialState)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('loading')
    setError(null)

    try {
      const payload = {
        ...form,
        experienceYears: form.experienceYears === '' ? undefined : Number(form.experienceYears)
      }

      await ApplicationsAPI.submit(payload)
      setStatus('success')
      resetForm()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setStatus('error')
    }
  }

  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-orange-300">Apply Today</p>
        <h3 className="mt-2 text-3xl font-semibold text-white">Launch your next chapter with TAG Trans</h3>
        <p className="mt-2 text-sm text-slate-300">
          Zero money down lease-on, national parts accounts, and concierge dispatch built for owner-operators.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit} id="apply-form">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="First Name" required value={form.firstName} onChange={handleChange('firstName')} />
          <FormField label="Last Name" required value={form.lastName} onChange={handleChange('lastName')} />
          <FormField type="email" label="Email" required value={form.email} onChange={handleChange('email')} />
          <FormField label="Phone" required value={form.phone} onChange={handleChange('phone')} />
          <FormField
            label="Years of experience"
            type="number"
            value={form.experienceYears}
            onChange={handleChange('experienceYears')}
          />
          <FormField
            label="Primary equipment"
            placeholder="Flatbed, Dry Van, Step Deck..."
            value={form.equipmentType ?? ''}
            onChange={handleChange('equipmentType')}
          />
          <FormField
            label="Preferred freight lanes"
            value={form.preferredFreight ?? ''}
            onChange={handleChange('preferredFreight')}
          />
          <FormField
            label="Home base"
            placeholder="City, State"
            value={form.homeBase ?? ''}
            onChange={handleChange('homeBase')}
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-white">Tell us about your business</label>
          <textarea
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-400 focus:bg-slate-900/40"
            rows={4}
            value={form.message ?? ''}
            onChange={handleChange('message')}
            placeholder="What freight do you love? What do you want from your next partnership?"
          />
        </div>

        <div className="space-y-3">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 px-6 py-3 text-base font-semibold text-white shadow-xl shadow-orange-500/40 transition hover:translate-y-0.5 hover:shadow-orange-500/60 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? <Loader2 className="animate-spin" size={18} /> : null}
            Submit Application
          </button>

          {status === 'success' ? (
            <p className="flex items-center gap-2 text-sm text-green-300">
              <CheckCircle2 size={16} />
              Thanks! Our recruiting team will reach out within one business day.
            </p>
          ) : null}

          {status === 'error' ? (
            <p className="flex items-center gap-2 text-sm text-rose-300">
              <AlertTriangle size={16} />
              {error}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  )
}

type FormFieldProps = {
  label: string
  value: string | number | undefined
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  placeholder?: string
  type?: string
}

function FormField({ label, value, onChange, required, placeholder, type = 'text' }: FormFieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold text-white">
      {label}
      <input
        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-400 focus:bg-slate-900/40"
        value={value ?? ''}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        type={type}
      />
    </label>
  )
}
