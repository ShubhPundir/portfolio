'use client'

import Link from 'next/link'
import { useState } from 'react'

const links = [
  ['/#services', 'Services'],
  ['/freelancing', 'Client work'],
  ['/allprojects', 'Projects'],
  ['/writings', 'Writing'],
  ['/techstack', 'Tech stack']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <nav className="portfolio-wrap site-nav" aria-label="Main navigation">
      <Link href="/" className="wordmark" onClick={() => setOpen(false)}>Shubh Pundir<span>.</span></Link>
      <button className="menu-button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <div className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="nav-contact" href="/#contact" onClick={() => setOpen(false)}>Contact →</Link>
      </div>
    </nav>
  </header>
}
