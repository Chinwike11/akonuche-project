import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Section } from '../components/Section.jsx'
import { POSTS } from '../data/content.js'
import { pic } from '../data/site.js'

export default function Blog() {
  return (
    <>
      <PageHeader title="Akonuche blog" sub="Study tips, guides and stories for learners, parents and tutors." crumb="Blog" />
      <Section>
        <div className="tw-grid md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-4">
          {POSTS.map(p => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="card border-0 shadow-sm lift overflow-hidden h-100 text-decoration-none text-body">
              <img src={pic(p.img)} alt="" className="tw-h-44 tw-w-full tw-object-cover" />
              <div className="card-body"><span className="badge text-bg-primary mb-2">{p.tag}</span><h2 className="h5">{p.title}</h2><p className="text-body-secondary">{p.ex}</p><small className="text-body-secondary">{p.date}</small></div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
