export default function LupicLogo({ light = false }: { light?: boolean }) {
  const mark = light
    ? 'h-16 w-auto rounded-full bg-white p-1.5'
    : 'h-16 w-auto'
  const textColor = light ? 'text-white/80' : 'text-lum-slate-warm'

  return (
    <span className="flex items-center gap-3">
      <img
        src="/images/lupic-logo-mark.png"
        alt="LUPIC"
        className={mark}
      />
      <span className={`flex flex-col text-[12.5px] font-semibold leading-[1.25] tracking-[0.01em] ${textColor}`}>
        <span>Leading University</span>
        <span>Project for</span>
        <span>International Cooperation</span>
      </span>
    </span>
  )
}
