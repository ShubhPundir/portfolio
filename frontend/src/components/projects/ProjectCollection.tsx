import { projects } from './projectsData'

export default function ProjectCollection() {
  return <>
    <p className="collection-meta">{projects.length} projects</p>
    <div className="collection-grid project-stories">
      {projects.map(project => <article className="collection-card" key={project.name}>
        <h2>{project.name}</h2>
        <div className="project-story">
          <h3>Problem and motivation</h3>
          <p>{project.problem}</p>
          <h3>Solution</h3>
          <div className="collection-description">{project.description}</div>
        </div>
        <div className="tech-tags">{project.tags.map(t => <span key={t}>{t}</span>)}</div>
        <a className="collection-link" href={project.repoLink} target="_blank" rel="noopener noreferrer">View repository ↗</a>
      </article>)}
    </div>
  </>
}
