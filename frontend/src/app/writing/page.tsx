import Navbar from '@/components/Navbar'
import { writingPosts } from '@/data/writingData'

export default function BlogsPage() {
  return <>
    <Navbar />
    <main className="collection-page">
      <div className="portfolio-wrap">
        <header className="collection-header"><p className="eyebrow">Ideas and notes</p><h1>Writing</h1><p>Practical perspectives on AI, automation and software engineering.</p></header>
        <div className="collection-grid">
          {writingPosts.map(blog => <article className="collection-card writing-card" key={blog.id}>
            {blog.thumbnail && <img className="writing-thumbnail" src={blog.thumbnail} alt="" loading="lazy" />}
            <p className="collection-meta">{blog.platform} · {blog.date}</p>
            <h2>{blog.title}</h2><p>{blog.excerpt}</p>
            <div className="tech-tags">{blog.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <a className="collection-link" href={blog.link} target="_blank" rel="noopener noreferrer">Read article ↗</a>
          </article>)}
        </div>
      </div>
    </main>
  </>
}
