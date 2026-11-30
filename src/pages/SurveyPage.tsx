import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Send } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import PageMeta from '../components/PageMeta'

const EMPTY = {
  full_name: '',
  institution: '',
  department: '',
  position: '',
  position_other: '',
  country: '',
  email: '',
  consent: false,
  website: '',
}

export default function SurveyPage() {
  const [form, setForm] = useState({ ...EMPTY })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(current => ({ ...current, [key]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.full_name.trim() || !form.position || (form.position === 'other' && !form.position_other.trim())) {
      setError('Please complete the required fields. / Iltimos, majburiy maydonlarni to‘ldiring.')
      setStatus('error'); return
    }
    if (!form.consent) {
      setError('Please agree to the personal data collection to continue. / Davom etish uchun shaxsiy ma’lumotlarni yig‘ishga rozilik bering.')
      setStatus('error'); return
    }
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address. / Iltimos, to‘g‘ri elektron pochta kiriting.')
      setStatus('error'); return
    }
    setStatus('sending'); setError('')
    try {
      const response = await fetch('/api/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, language: 'en' }),
      })
      if (!response.ok) throw new Error('failed')
      setStatus('success')
      setForm({ ...EMPTY })
    } catch {
      setStatus('error')
      setError('Something went wrong. Please try again. / Xatolik yuz berdi. Qayta urinib ko‘ring.')
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PageMeta
        title="International Symposium Survey | Xalqaro simpozium so‘rovi | KMI - LUPIC"
        description="International Symposium Survey — Xalqaro simpozium so‘rovi"
      />
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-lum-panel-border">
        <img
          src="/videos/lab-hero-poster.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,43,87,0.94)_0%,rgba(11,43,87,0.82)_45%,rgba(11,43,87,0.45)_100%)]" />
        <div className="relative w-full px-4 py-14 md:px-8 md:py-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F9B9AF]">LUPIC · KMI</p>
          <h1 className="mt-3 text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold leading-tight text-white">
            International Symposium Survey
            <span className="mt-1 block text-[0.62em] font-semibold text-[#DDE4EE]">Xalqaro simpozium so‘rovi</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DDE4EE]">
            Thank you for joining us. Please share a few details — it takes less than a minute.
            <span className="mt-1 block">Bizga qo‘shilganingiz uchun tashakkur. Bir necha ma’lumotni ulashing — bir daqiqadan kam vaqt oladi.</span>
          </p>
        </div>
      </section>

      <main className="flex-1 px-4 py-10 md:px-8 md:py-14">
        <div className="mx-auto w-full max-w-2xl">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="lum-card flex flex-col items-center px-6 py-14 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F7EF]">
                <CheckCircle2 className="h-8 w-8 text-emerald-600" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-lum-navy">Thank you! / Tashakkur!</h2>
              <p className="mt-2 text-sm text-lum-slate-warm">Your response has been recorded. / Javobingiz qayd etildi.</p>
              <button
                type="button"
                onClick={() => { setStatus('idle'); setError('') }}
                className="btn-lum-secondary mt-6"
              >
                Submit another response / Yana javob yuborish
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="lum-card p-5 md:p-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">Full Name (Last, Given) / To‘liq ism (familiya, ism) *</span>
                  <input value={form.full_name} onChange={set('full_name')} autoComplete="name" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">Institution / Muassasa</span>
                  <input value={form.institution} onChange={set('institution')} autoComplete="organization" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">Department / Bo‘lim</span>
                  <input value={form.department} onChange={set('department')} className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">Country / Mamlakat</span>
                  <input value={form.country} onChange={set('country')} autoComplete="country-name" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">Email / Elektron pochta</span>
                  <input type="email" value={form.email} onChange={set('email')} autoComplete="email" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block md:col-span-2">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">Position / Lavozim *</span>
                  <select value={form.position} onChange={set('position')} className="w-full px-3 py-2.5 text-sm">
                    <option value="">Select… / Tanlang…</option>
                    <option value="professor">Professor / Professor</option>
                    <option value="researcher">Researcher / Tadqiqotchi</option>
                    <option value="medical">Medical Doctor / Shifokor</option>
                    <option value="student">Student / Talaba</option>
                    <option value="government">Government Official / Davlat xizmatchisi</option>
                    <option value="other">Other / Boshqa</option>
                  </select>
                </label>
                {form.position === 'other' && (
                  <label className="block md:col-span-2">
                    <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">Please specify / Iltimos, aniqlashtiring *</span>
                    <input value={form.position_other} onChange={set('position_other')} className="w-full px-3 py-2.5 text-sm" />
                  </label>
                )}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={set('website')}
                  className="hidden"
                  aria-hidden="true"
                />
              </div>

              <label className="mt-5 flex items-start gap-2.5 rounded-xl border border-lum-panel-border bg-lum-soft/60 p-3.5">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={e => setForm(current => ({ ...current, consent: e.target.checked }))}
                  className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#0B2B57]"
                />
                <span className="text-[11px] leading-relaxed text-lum-slate-light">
                  I agree to the collection and use of my information for event administration and reporting.
                  <span className="mt-1 block">Men ma’lumotlarimni tadbir ma’muriyati va hisoboti uchun yig‘ish va ishlatishga roziman.</span>
                </span>
              </label>

              {status === 'error' && error && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>
              )}

              <p className="mt-4 text-[11px] leading-relaxed text-lum-slate-warm">
                Your details are used only for symposium participation records.
                <span className="block">Ma’lumotlaringiz faqat simpozium ishtiroki yozuvlari uchun ishlatiladi.</span>
              </p>

              <button type="submit" disabled={status === 'sending'} className="btn-lum-primary mt-5 w-full justify-center disabled:opacity-60">
                <Send className="h-4 w-4" />
                {status === 'sending' ? 'Sending… / Yuborilmoqda…' : 'Submit survey / So‘rovni yuborish'}
              </button>
            </form>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
