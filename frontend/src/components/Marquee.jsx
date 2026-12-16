// Endless sideways scroll. Children are rendered twice so the loop has no gap. `reverse` scrolls the other way.
export default function Marquee({ children, reverse }) {
  return (
    <div className={`marquee ${reverse ? 'rev' : ''}`}>
      <div className="marquee-track">{children}<div style={{ display: 'contents' }} aria-hidden="true">{children}</div></div>
    </div>
  )
}
