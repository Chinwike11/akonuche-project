import Reveal from './Reveal.jsx'

export function Section({ children, alt, className = '' }) {
  return <section className={`py-5 ${alt ? 'bg-body-tertiary' : ''} ${className}`}><div className="container py-lg-4"><Reveal>{children}</Reveal></div></section>
}
export const Head = ({ eyebrow, title, sub, center }) => (
  <div className={`mb-5 ${center ? 'text-center' : ''}`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2 className="display-6 mt-2 mb-2">{title}</h2>
    {sub && <p className="text-body-secondary mb-0 tw-max-w-2xl" style={center ? { margin: '0 auto' } : {}}>{sub}</p>}
  </div>
)
