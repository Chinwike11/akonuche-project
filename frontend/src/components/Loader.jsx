// Full-screen loading screen: the big "A" icon pulses inside two spinning rings.
// To use your own PNG instead, replace <div className="loader-a">A</div> with <img src={yourImage} alt="Akonuche" className="loader-a" />
export default function Loader({ hide }) {
  return (
    <div className={`loader ${hide ? 'hide' : ''}`} role="status" aria-live="polite" aria-hidden={hide}>
      <span className="blob b1"></span><span className="blob b2"></span>
      <div className="loader-mark">
        <span className="loader-orbit"></span><span className="loader-orbit o2"></span>
        <div className="loader-a">A</div>
      </div>
      <div className="display fs-2 fw-bold">Akonuche</div>
      <div className="loader-bar"><i></i></div>
    </div>
  )
}
