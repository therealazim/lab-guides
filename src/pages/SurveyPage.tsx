import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Send } from 'lucide-react'
import { useI18n } from '../i18n'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import PageMeta from '../components/PageMeta'

const EMPTY = {
  full_name: '',
  organization: '',
  position: '',
  email: '',
  country: '',
  category: '',
  category_other: '',
  website: '',
}

export default function SurveyPage() {
  const { lang, t } = useI18n()
  const [form, setForm] = useState({ ...EMPTY })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(current => ({ ...current, [key]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.full_name.trim() || !form.category || (form.category === 'other' && !form.category_other.trim())) {
      setError(t('surveyRequired')); setStatus('error'); return
    }
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
      setError(t('surveyInvalidEmail')); setStatus('error'); return
    }
    setStatus('sending'); setError('')
    try {
      const response = await fetch('/api/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, language: lang }),
      })
      if (!response.ok) throw new Error('failed')
      setStatus('success')
      setForm({ ...EMPTY })
    } catch {
      setStatus('error')
      setError(t('surveyError'))
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PageMeta title={`${t('surveyTitle')} | KMI - LUPIC`} description={t('surveyIntro')} />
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
          <h1 className="mt-3 text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-tight text-white">{t('surveyTitle')}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#DDE4EE]">{t('surveyIntro')}</p>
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
              <h2 className="mt-5 text-xl font-bold text-lum-navy">{t('surveyThanks')}</h2>
              <p className="mt-2 text-sm text-lum-slate-warm">{t('surveyThanksDesc')}</p>
              <button
                type="button"
                onClick={() => { setStatus('idle'); setError('') }}
                className="btn-lum-secondary mt-6"
              >
                {t('surveyAgain')}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="lum-card p-5 md:p-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{t('surveyName')} *</span>
                  <input value={form.full_name} onChange={set('full_name')} autoComplete="name" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{t('surveyOrg')}</span>
                  <input value={form.organization} onChange={set('organization')} autoComplete="organization" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{t('surveyPosition')}</span>
                  <input value={form.position} onChange={set('position')} className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{t('surveyEmail')}</span>
                  <input type="email" value={form.email} onChange={set('email')} autoComplete="email" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{t('surveyCountry')}</span>
                  <input value={form.country} onChange={set('country')} autoComplete="country-name" className="w-full px-3 py-2.5 text-sm" />
                </label>
                <label className="block md:col-span-2">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{t('surveyCategory')} *</span>
                  <select value={form.category} onChange={set('category')} className="w-full px-3 py-2.5 text-sm">
                    <option value="">{t('surveyChoose')}</option>
                    <option value="guest">{t('surveyCatGuest')}</option>
                    <option value="professor">{t('surveyCatProfessor')}</option>
                    <option value="student">{t('surveyCatStudent')}</option>
                    <option value="government">{t('surveyCatGovernment')}</option>
                    <option value="other">{t('surveyCatOther')}</option>
                  </select>
                </label>
                {form.category === 'other' && (
                  <label className="block md:col-span-2">
                    <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-lum-slate-warm">{t('surveySpecify')} *</span>
                    <input value={form.category_other} onChange={set('category_other')} className="w-full px-3 py-2.5 text-sm" />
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

              {status === 'error' && error && (
                <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>
              )}

              <p className="mt-5 text-[11px] leading-relaxed text-lum-slate-warm">{t('surveyPrivacy')}</p>

              <button type="submit" disabled={status === 'sending'} className="btn-lum-primary mt-5 w-full justify-center disabled:opacity-60">
                <Send className="h-4 w-4" />
                {status === 'sending' ? t('surveySending') : t('surveySubmit')}
              </button>
            </form>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
