import { CloudCheck, CloudAlert, LoaderCircle } from 'lucide-react'

export default function Header({ status, working, error }) {
  const Icon = working ? LoaderCircle : error ? CloudAlert : CloudCheck
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-black">
      <div className="wrap flex h-17 items-center justify-between">
        <div className="flex items-center gap-2.5 text-[23px] font-extrabold tracking-tight">
          <img src="/favicon.svg" width="36" alt="" />SplitEasy
        </div>
        <small role="status" className="flex items-center gap-2 text-right">
          <Icon size={16} className={working ? 'motion-safe:animate-spin text-accent' : error ? 'text-rose-400' : 'text-emerald-400'} />
          {status}
        </small>
      </div>
    </header>
  )
}
