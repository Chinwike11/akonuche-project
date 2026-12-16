import { useEffect, useState } from 'react'

// A thin blue progress bar at the top and a "back to top" button.
export default function ScrollUi() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const f = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setP(max > 0 ? (h.scrollTop / max) * 100 : 0) }
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <div className="scroll-progress" style={{ width: `${p}%` }} aria-hidden="true"></div>
      <button className={`to-top ${p > 12 ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>
    </>
  )
}
