'use client'

import { useState } from 'react'
import { projects } from './projectsData'
import { TAGS, type TagType } from './types'

export default function ProjectCollection() {
  const [tag, setTag] = useState<TagType | ''>('')
  const visible = projects.filter(project => !tag || project.tags.includes(tag))
  return <>
    <div className="collection-filters" aria-label="Filter projects">
      {(['', ...Object.values(TAGS)] as (TagType | '')[]).map(item =>
        <button key={item} aria-pressed={tag === item} onClick={() => setTag(item)}>{item || 'All projects'}</button>
      )}
    </div>
    <p className="collection-meta">{visible.length} projects</p>
    <div className="collection-grid">
      {visible.map(project => <article className="collection-card" key={project.name}>
        <h2>{project.name}</h2>
        <div className="collection-description">{project.description}</div>
        <div className="tech-tags">{project.tags.map(t => <span key={t}>{t}</span>)}</div>
        <a className="collection-link" href={project.repoLink} target="_blank" rel="noopener noreferrer">View repository ↗</a>
      </article>)}
    </div>
  </>
}
