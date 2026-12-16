import PageHeader from '../components/PageHeader.jsx'
import { POLICIES } from '../data/content.js'

export default function Policy({ kind }) {
  const p = POLICIES[kind]
  return (
    <>
      <PageHeader title={p.title} crumb={p.title} />
      <div className="container py-5 tw-max-w-3xl">
        <p className="lead">{p.intro}</p>
        {p.items.map(([h, t]) => <div key={h} className="mb-4"><h2 className="h5">{h}</h2><p className="mb-0">{t}</p></div>)}
      </div>
    </>
  )
}
