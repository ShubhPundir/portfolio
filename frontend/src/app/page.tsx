import Hero from '@/app/_sections/Hero'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import Contact from '@/app/_sections/Contact'
import WorkExperience from '@/app/_sections/WorkExperience'

export default function Home() {
  return <>
    <Navbar />
    <main>
      <Hero />
      <section id="services" className="home-section">
        <div className="portfolio-wrap">
          <p className="eyebrow">Capabilities</p>
          <h2>Engineering for real operations</h2>
          <div className="capability-grid">
            {[
              ['Backend systems', 'Reliable APIs and services that connect products with business workflows.'],
              ['Applied AI', 'Retrieval and conversational systems that help teams find answers and handle routine work.'],
              ['Data & automation', 'Pipelines and dashboards that turn fragmented data into timely decisions.']
            ].map(([title, copy]) => <article className="capability-card" key={title}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>
      <section id="case-studies" className="home-section featured-section">
        <div className="portfolio-wrap">
          <p className="eyebrow">Selected work</p>
          <h2>Results from client engagements</h2>
          <div className="capability-grid">
            {[
              ['Enterprise document retrieval', 'Reduced retrieval time from 45 seconds to 3 seconds.'],
              ['Customer operations', 'Automated 68% of support volume through CRM integration.'],
              ['Business intelligence', 'Automated 20+ hours of weekly reporting.']
            ].map(([title, copy]) => <article className="capability-card" key={title}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
          <Link className="secondary-action inline-block mt-6" href="/freelancing">View all client work →</Link>
        </div>
      </section>
      <WorkExperience />
      <Contact />
    </main>
  </>
}
