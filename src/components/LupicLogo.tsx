export default function LupicLogo({ light = false }: { light?: boolean }) {
  if (light) {
    return (
      <span className="inline-flex items-center justify-center rounded-2xl bg-white p-2">
        <img
          src="/images/lupic-logo.png"
          alt="LUPIC — Leading University Project for International Cooperation"
          className="h-24 w-auto"
        />
      </span>
    )
  }
  return (
    <img
      src="/images/lupic-logo.png"
      alt="LUPIC — Leading University Project for International Cooperation"
      className="h-[88px] w-auto md:h-[96px]"
    />
  )
}
