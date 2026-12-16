import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { POSTS } from '../data/content.js'
import { pic } from '../data/site.js'

export default function BlogPost() {
  const p = POSTS.find(x => x.slug === useParams().slug)
  if (!p) return <div className="container py-5">Post not found. <Link to="/blog">Back to the blog</Link></div>
  return (
    <>
      <PageHeader title={p.title} sub={`${p.tag} · ${p.date}`} crumb="Blog" />
      <div className="container py-5 tw-max-w-3xl">
        <img src={pic(p.img)} alt="" className="img-fluid rounded-4 shadow mb-4 w-100" />
        {p.body.map((t, i) => <p key={i} className="fs-5">{t}</p>)}
        <Link to="/blog" className="btn btn-outline-primary">← All articles</Link>
      </div>
    </>
  )
}
