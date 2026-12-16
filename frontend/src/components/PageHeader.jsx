import { pic } from '../data/site.js'

// Each page header gets a picture, chosen by its breadcrumb name.
const MAP = [['Find a tutor', 'hero-mentor'], ['Subjects', 'hero-library'], ['How it works', 'hero-group'], ['About', 'hero-graduation'], ['Blog', 'hero-library'], ['Help', 'hero-help'], ['Contact', 'hero-help'], ['Become a tutor', 'hero-mentor'], ['Dashboard', 'hero-code']]
const pickImg = (crumb = '') => (MAP.find(([k]) => crumb.startsWith(k)) || [0, 'hero-family'])[1]

export default function PageHeader({ title, sub, crumb }) {
  return (
    <section className="page-header tw-text-white">
      <img src={pic(pickImg(crumb))} alt="" aria-hidden="true" className="ph-img" />
      <span className="ph-blob" style={{ width: 220, height: 220, left: '8%', top: -90 }}></span>
      <span className="ph-blob" style={{ width: 120, height: 120, right: '22%', bottom: 30, animationDelay: '-4s' }}></span>
      <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
        <small className="tw-text-blue-200">Home{crumb ? ` / ${crumb}` : ''}</small>
        <h1 className="display-5 mt-1 mb-2 fade-up">{title}</h1>
        {sub && <p className="lead tw-text-blue-100 mb-3 tw-max-w-2xl">{sub}</p>}
      </div>
      <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30C240 70 480 0 720 30s480 40 720 0v30H0z" /></svg>
    </section>
  )
}
