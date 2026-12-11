import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import PageMeta from '../components/PageMeta'
import { useI18n } from '../i18n'

const formatDate = (value?: string) => {
  if (!value) return ''
  const parsed = new Date(`${value.slice(0, 10)}T00:00:00`)
  return Number.isNaN(parsed.getTime()) ? value : new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(parsed)
}

const postImages = (item: any): string[] => {
  const images = Array.isArray(item?.images) ? item.images.filter(Boolean) : []
  return images.length ? images : item?.image ? [item.image] : []
}

export default function NewsPage() {
  const { t } = useI18n()
  const [params] = useSearchParams()
  const postId = params.get('post')
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    window.scrollTo(0, 0)
    const initial = (window as any).__INITIAL_DATA__
    if (initial?.news?.length) setItems(initial.news)
    async function load() {
      try {
        const r = await fetch('/api/news')
        const data = await r.json()
        if (Array.isArray(data)) setItems(data)
      } catch {}
    }
    load()
  }, [])

  const posts = useMemo(() => {
    if (!postId) return items
    const filtered = items.filter(item => String(item.id) === postId)
    return filtered.length ? filtered : items
  }, [items, postId])

  useEffect(() => {
    if (!postId || !posts.length) return
    const el = document.getElementById(`post-${postId}`)
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
  }, [postId, posts.length])

  return (
    <div className="flex min-h-screen flex-col bg-[#F4EFE4]">
      <PageMeta title={`${t('latestNewsTitle')} | KMI - LUPIC`} description={t('newsUpdatesSoonDesc')} />
      <SiteHeader />

      <main className="flex-1 px-4 pb-24 pt-10 md:px-8 md:pt-14">
        <div className="mx-auto w-full max-w-3xl">
          <p className="mb-8 text-right text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B6F73]">
            KMI · LUPIC — {t('latestNewsTitle')}
          </p>

          {posts.length === 0 ? (
            <div className="py-24 text-center">
              <h1 className="text-xl font-semibold text-[#20242A]">{t('newsUpdatesSoon')}</h1>
              <p className="mt-2 text-sm text-[#6B6F73]">{t('newsUpdatesSoonDesc')}</p>
            </div>
          ) : posts.map((item: any, index: number) => {
            const images = postImages(item)
            const date = formatDate(item.upload_date || item.created_at)
            const paragraphs = String(item.description || '').split(/\n+/).filter(Boolean)
            return (
              <article key={item.id ?? index} id={`post-${item.id}`} className="mb-24 scroll-mt-28 last:mb-0">
                <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#0E7C86]">
                  <span className="inline-block h-3 w-3 bg-[#0E7C86]" />
                  News · LUPIC
                </div>
                <h1 className="mt-4 text-[clamp(1.9rem,4.4vw,2.7rem)] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#20242A]">
                  {item.title}
                </h1>
                {date && <p className="mt-3 text-[clamp(1rem,2vw,1.25rem)] font-medium text-[#5C6166]">{date}</p>}

                {images.length > 0 && (
                  <div className="mt-8 space-y-4">
                    <img src={images[0]} alt={item.title} className="w-full object-cover" />
                    {images.slice(1).map((image, i) => (
                      <img key={i} src={image} alt={`${item.title} ${i + 2}`} className="w-full object-cover" />
                    ))}
                  </div>
                )}

                <div className="mt-7 border-t border-[#D8D2C6]" />

                <div className="mt-5 inline-block bg-[#CDE7E8] px-2.5 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0E6E75]">
                  LUPIC
                </div>

                <div className="mt-4 space-y-4 text-[clamp(1rem,2vw,1.16rem)] leading-[1.9] text-[#23272B]">
                  {(paragraphs.length ? paragraphs : [t('newsUpdatesSoonDesc')]).map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 text-right text-[14px] font-medium text-[#9A958B]">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </article>
            )
          })}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
