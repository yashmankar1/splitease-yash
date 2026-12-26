import { useEffect, useState } from 'react'

export default function DashboardLoading() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="banner">
        <h1 className="text-2xl font-bold tracking-tight">Loading your trip</h1>
        <p role="status" className="mt-2 max-w-64 text-sky-100">
          {slow ? 'Still waiting for the server. You can stay on this page.' : 'Getting group members and expenses…'}
        </p>
        <div className="mt-7 flex gap-6" aria-hidden="true">
          <div className="placeholder h-10 w-28" />
          <div className="placeholder h-10 w-24" />
        </div>
      </div>
      <div className="dashboard" aria-hidden="true">
        {['members', 'entry', 'history', 'balances'].map(area => (
          <section key={area} className={area + ' grid gap-5'}>
            <div className="placeholder h-6 w-2/5" />
            {area === 'entry' ? (
              <>
                <div className="placeholder mt-5 h-11" />
                <div className="grid grid-cols-2 gap-4 mt-5">
                  <div className="placeholder h-11" />
                  <div className="placeholder h-11" />
                </div>
                <div className="placeholder h-11 rounded-full" />
              </>
            ) : Array.from({ length: area === 'members' ? 1 : 3 }, (_, index) => (
              <div className="flex items-center gap-3" key={index}>
                <div className="placeholder size-10 rounded-full" />
                <div className="placeholder h-4 w-1/3" />
                <div className="placeholder ml-auto h-5 w-16" />
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}
