import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Send } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import PageMeta from '../components/PageMeta'

type SurveyLang = 'en' | 'uz'

const S = {
  en: {
    title: 'International Symposium Survey',
    intro: 'Thank you for joining us. Please share a few details — it takes less than a minute.',
    name: 'Full Name (Last, Given)',
    institution: 'Institution',
    department: 'Department',
    position: 'Position',
    choose: 'Select…',
    professor: 'Professor',
    researcher: 'Researcher',
    medical: 'Medical Doctor',
    student: 'Student',
    government: 'Government Official',
    other: 'Other',
    specify: 'Please specify',
    country: 'Country',
    email: 'Email',
    consent: 'I agree to the collection and use of my information for event administration and reporting.',
    submit: 'Submit survey',
    sending: 'Sending…',
    thanks: 'Thank you!',
    thanksDesc: 'Your response has been recorded.',
    again: 'Submit another response',
    required: 'Please complete the required fields.',
    consentRequired: 'Please agree to the personal data collection to continue.',
    invalidEmail: 'Please enter a valid email address.',
    privacy: 'Your details are used only for symposium participation records.',
    error: 'Something went wrong. Please try again.',
  },
  uz: {
    title: 'Xalqaro simpozium so‘rovi',
    intro: 'Bizga qo‘shilganingiz uchun tashakkur. Bir necha ma’lumotni ulashing — bir daqiqadan kam vaqt oladi.',
    name: 'To‘liq ism (familiya, ism)',
    institution: 'Muassasa',
    department: 'Bo‘lim / kafedra',
    position: 'Lavozim',
    choose: 'Tanlang…',
    professor: 'Professor',
    researcher: 'Tadqiqotchi',
    medical: 'Shifokor',
    student: 'Talaba',
    government: 'Davlat xizmatchisi',
    other: 'Boshqa',
    specify: 'Iltimos, aniqlashtiring',
    country: 'Mamlakat',
    email: 'Elektron pochta',
    consent: 'Men ma’lumotlarimni tadbir ma’muriyati va hisoboti uchun yig‘ish va ishlatishga roziman.',
    submit: 'So‘rovni yuborish',
    sending: 'Yuborilmoqda…',
    thanks: 'Tashakkur!',
    thanksDesc: 'Javobingiz qayd etildi.',
    again: 'Yana javob yuborish',
    required: 'Iltimos, majburiy maydonlarni to‘ldiring.',
    consentRequired: 'Davom etish uchun shaxsiy ma’lumotlarni yig‘ishga rozilik bering.',
    invalidEmail: 'Iltimos, to‘g‘ri elektron pochta kiriting.',
    privacy: 'Ma’lumotlaringiz faqat simpozium ishtiroki yozuvlari uchun ishlatiladi.',
    error: 'Xatolik yuz berdi. Qayta urinib ko‘ring.',
  },
}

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
  const initial = typeof localStorage !== 'undefined' && localStorage.getItem('language') === 'uz' ? 'uz' : 'en'
  const [uiLang, setUiLang] = useState<SurveyLang>(initial)
  const [form, setForm] = useState({ ...EMPTY })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const s = S[uiLang]

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(current => ({ ...current, [key]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.full_name.trim() || !form.position || (form.position === 'other' && !form.position_other.trim())) {
      setError(s.required); setStatus('error'); return
    }
    if (!form.consent) {
      setError(s.consentRequired); setStatus('error'); return
    }
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
      setError(s.invalidEmail); setStatus('error'); return
    }
    setStatus('sending'); setError('')
    try {
      const response = await fetch('/api/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, language: uiLang }),
      })
      if (!response.ok) throw new Error('failed')
      setStatus('success')
      setForm({ ...EMPTY })
    } catch {
      setStatus('error')
      setError(s.error)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PageMeta title={`${s.title} | KMI - LUPIC`} description={s.intro} />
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
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F9B9AF]">LUPIC · KMI</p>
              <h1 className="mt-3 text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-tight text-white">{s.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DDE4EE]">{s.intro}</p>
            </div>
            <div className="flex flex-shrink-0 items-center rounded-full border border-white/25 bg-white/10 p-0.5 text-[10px] font-bold uppercase tracking-[0.1em]">
              {(['en', 'uz'] as SurveyLang[]).map(code => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setUiLang(code)}
                  className={`rounded-full px-2.5 py-1 transition-colors ${uiLang === code ? 'bg-white text-lum-navy' : 'text-white/80 hover:text-white'}`}
                >
                  {code === 'en' ? 'EN' : 'UZ'}
                </button>
              ))}
            </div>
          </div>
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
              <h2 className="mt-5 text-xl font-bold text-lum-navy">{s.thanks}</h2>
              <p className="mt-2 text-sm text-lum-slate-warm">{s.thanksDesc}</p>
              <button
                type="button"
                onClick={() => { setStatus('idle'); setError('') }}
                className="btn-lum-secondary mt-6"
              >
                {s.again}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="lum-card p-5 md:p-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{s.name} *</span>
                  <input value={form.full_name} onChange={set('full_name')} autoComplete="name" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{s.institution}</span>
                  <input value={form.institution} onChange={set('institution')} autoComplete="organization" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{s.department}</span>
                  <input value={form.department} onChange={set('department')} className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{s.country}</span>
                  <input value={form.country} onChange={set('country')} autoComplete="country-name" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{s.email}</span>
                  <input type="email" value={form.email} onChange={set('email')} autoComplete="email" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block md:col-span-2">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{s.position} *</span>
                  <select value={form.position} onChange={set('position')} className="w-full px-3 py-2.5 text-sm">
                    <option value="">{s.choose}</option>
                    <option value="professor">{s.professor}</option>
                    <option value="researcher">{s.researcher}</option>
                    <option value="medical">{s.medical}</option>
                    <option value="student">{s.student}</option>
                    <option value="government">{s.government}</option>
                    <option value="other">{s.other}</option>
                  </select>
                </label>
                {form.position === 'other' && (
                  <label className="block md:col-span-2">
                    <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{s.specify} *</span>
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
                <span className="text-[11px] leading-relaxed text-lum-slate-light">{s.consent}</span>
              </label>

              {status === 'error' && error && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>
              )}

              <p className="mt-4 text-[11px] leading-relaxed text-lum-slate-warm">{s.privacy}</p>

              <button type="submit" disabled={status === 'sending'} className="btn-lum-primary mt-5 w-full justify-center disabled:opacity-60">
                <Send className="h-4 w-4" />
                {status === 'sending' ? s.sending : s.submit}
              </button>
            </form>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
