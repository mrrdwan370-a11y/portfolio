export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-ink-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(76,29,149,0.5),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_88%_5%,rgba(37,99,235,0.22),transparent_58%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_5%_35%,rgba(124,58,237,0.16),transparent_62%)]" />
      <div className="grid-lines absolute inset-x-0 top-0 h-[880px]" />
      <div className="absolute -top-48 start-1/4 h-[520px] w-[520px] animate-drift rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="absolute top-1/3 -end-32 h-[460px] w-[460px] animate-drift-slow rounded-full bg-blue-600/15 blur-[140px]" />
      <div className="absolute bottom-0 start-0 h-[420px] w-[420px] animate-drift rounded-full bg-fuchsia-600/10 blur-[150px]" />
      <div className="noise absolute inset-0" />
    </div>
  )
}
