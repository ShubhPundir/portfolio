import Navbar from '@/components/Navbar'
import ProjectCollection from '@/components/projects/ProjectCollection'

export default function AllProjectsPage() {
  return <>
    <Navbar />
    <main className="collection-page">
      <div className="portfolio-wrap">
        <header className="collection-header"><p className="eyebrow">Project library</p><h1>All projects</h1><p>A collection of engineering projects and experiments.</p></header>
        <ProjectCollection />
      </div>
    </main>
  </>
}
