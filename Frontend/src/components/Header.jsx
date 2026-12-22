import { HardDrive } from 'lucide-react'

export default function Header({ saved }) {
  return (
    <header className="border-b border-line bg-black">
      <div className="wrap flex h-17 items-center justify-between">
        <div className="flex items-center gap-2.5 text-[23px] font-extrabold tracking-tight">
          <img src="/favicon.svg" width="36" alt="" />SplitEasy
        </div>
        <small role="status" className="flex items-center gap-2 text-right">
          <HardDrive size={16} />
          {saved === false ? 'Unable to save changes' : 'Saved locally'}
        </small>
      </div>
    </header>
  )
}
