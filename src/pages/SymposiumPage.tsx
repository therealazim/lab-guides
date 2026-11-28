import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import PageMeta from '../components/PageMeta'

export default function SymposiumPage() {
  const { t } = useI18n()

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PageMeta title={`${t('symposiumTitle')} | KMI - LUPIC`} description={t('symposiumText')} />
      <SiteHeader />

      <main className="flex-1 px-4 py-10 md:px-8 md:py-14">
        <div className="mx-auto grid w-full max-w-4xl items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-lum-accent">LUPIC · KMI</p>
            <h1 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight text-lum-navy">{t('symposiumTitle')}</h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-lum-slate-warm">{t('symposiumText')}</p>
            <Link to="/survey" className="btn-lum-primary mt-7">
              {t('symposiumOpen')} <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="mt-4 text-[11px] text-lum-slate-warm/80">{t('symposiumNote')}</p>
          </div>

          <div className="lum-card mx-auto flex w-full max-w-xs flex-col items-center p-6 text-center">
            <img src="/images/survey-qr.png" alt={t('symposiumQrCaption')} className="w-full max-w-[260px]" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-lum-navy">{t('symposiumQrCaption')}</p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
