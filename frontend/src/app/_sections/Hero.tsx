'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import photo from '../../assets/formal-pic.jpg'

export default function Hero() {
  const [open, setOpen] = useState(false)
  return (
    <section className="portfolio-hero">
      <div className="portfolio-wrap hero-grid">
        <div>
          <p className="eyebrow"><span className="status-dot" /> Backend & AI Engineer</p>
          <h1>Hi, I’m Shubh.<br /><span>I build systems that solve business problems.</span></h1>
          <p className="hero-copy">I turn complex workflows into reliable APIs, AI systems, and data products. My focus is practical engineering that saves teams time and helps businesses grow.</p>
          <div className="hero-actions">
            <a className="primary-action" href="https://calendly.com/shb-pndr" target="_blank" rel="noopener noreferrer">Book a discovery call ↗</a>
            <Link className="secondary-action" href="/freelancing">Explore client work →</Link>
          </div>
          <div className="hero-links">
            <a href="https://github.com/ShubhPundir">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/shubh-pundir/">LinkedIn ↗</a>
            <a href="/portfolio/Shubh_Resume.pdf" download>Resume ↓</a>
          </div>
        </div>
        <div className="portrait-panel">
          <Image src={photo} alt="Shubh Pundir" priority className="portrait-image" />
          <div className="portrait-caption"><strong>Shubh Pundir</strong><span>Engineering & automation</span></div>
        </div>
      </div>
      <div className="portfolio-wrap">
        <aside className={`activity-drawer ${open ? 'drawer-open' : ''}`}>
          <button aria-expanded={open} aria-controls="shubh-activity" onClick={() => setOpen(!open)}>
            <span><span className="eyebrow">Currently</span><strong>What Shubh is up to</strong></span>
            <span className="drawer-toggle" aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
          {open && <div id="shubh-activity" className="activity-content">
            <p>Building backend services and exploring practical AI workflows, with a focus on retrieval, automation, and reliable data pipelines.</p>
            <Link href="/freelancing">See the client work behind these skills →</Link>
          </div>}
        </aside>
      </div>
    </section>
  )
}
