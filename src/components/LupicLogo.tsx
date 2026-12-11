export default function LupicLogo({ light = false }: { light?: boolean }) {
  const mark = light
    ? 'h-[72px] w-auto rounded-full bg-white p-1.5'
    : 'h-[72px] w-auto'
  const title = light ? 'text-white' : 'text-lum-navy'
  const subtitle = light ? 'text-white/70' : 'text-lum-slate-warm'

  return (
    <span className="flex items-center gap-2.5">
      <img
        src="/images/lupic-logo.svg"
        alt="LUPIC"
        className={mark}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`text-[26px] font-extrabold tracking-[-0.02em] ${title}`}>LUPIC</span>
        <span className={`mt-1 text-[8.5px] font-medium leading-[1.35] ${subtitle}`}>
          Leading University Project for
          <br />
          International Cooperation
        </span>
      </span>
    </span>
  )
}
