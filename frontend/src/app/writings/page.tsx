import Navbar from '@/components/Navbar'
import { writingPosts } from '@/data/writingData'

export default function WritingsPage() {
  return <>
    <Navbar />
    <main className="collection-page">
      <div className="portfolio-wrap">
        <header className="collection-header">
          <p className="eyebrow">Ideas and research</p>
          <h1>Writing</h1>
          <p>Articles and research on AI, automation and software engineering.</p>
        </header>
        <section aria-labelledby="articles-heading" className="writing-section">
          <div className="section-heading"><h2 id="articles-heading">Blogs and Articles</h2><p>Practical perspectives from my engineering work.</p></div>
          <div className="collection-grid">
            {writingPosts.map(post => <article className="collection-card writing-card" key={post.id}>
              {post.thumbnail && <img className="writing-thumbnail" src={post.thumbnail} alt="" loading="lazy" />}
              <p className="collection-meta">{post.platform} · {post.date}</p>
              <h3>{post.title}</h3><p>{post.excerpt}</p>
              <div className="tech-tags">{post.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a className="collection-link" href={post.link} target="_blank" rel="noopener noreferrer">Read article ↗</a>
            </article>)}
          </div>
        </section>
        <section aria-labelledby="research-heading" className="writing-section">
          <div className="section-heading"><h2 id="research-heading">Research Publications</h2><p>Published research and academic work.</p></div>
          <article className="collection-card research-card">
            <p className="eyebrow">Research paper</p>
            <h3>Music Recommendation Engines</h3>
            <p>A research paper exploring music recommendation systems and how they can support personalized music discovery.</p>
            <a className="primary-action" href="https://www.ijdieret.in/Upload/IJDI-ERET/December-2026-Vol-15-No-2/December-2026-Vol-15-No-2_JD_2603.pdf" target="_blank" rel="noopener noreferrer">Read paper (PDF) ↗</a>
          </article>
        </section>
      </div>
    </main>
  </>
}
