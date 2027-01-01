import Navbar from '@/components/Navbar'

export default function TechStackPage() {
  const techStackData = [
    {
      title: "Languages",
      icon: "💻",
      items: [
        { name: "Rust", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg" },
        { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
        { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" }
      ]
    },
    {
      title: "Backend",
      icon: "⚙️",
      items: [
        { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
        { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
        { name: "Django", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
        { name: "NestJS", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nestjs.svg" },
        { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" }
      ]
    },
    {
      title: "Cloud",
      icon: "☁️",
      items: [
        { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
        { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" }
      ]
    },
    {
      title: "Databases",
      icon: "🗄️",
      items: [
        { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg" },
        { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
        { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg" },
        { name: "Cassandra", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cassandra/cassandra-original-wordmark.svg" }
      ]
    },
    {
      title: "AI Technologies",
      icon: "🤖",
      items: [
        { name: "RAG", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "ML/DL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
        { name: "Langchain", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "Chatbots", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" }
      ]
    },
    {
        title: "Tools & Softwares",
        icon: "🛠️",
        items: [
            { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
            { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
            { name: "Tableau", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tableau.svg" },
            { name: "PowerBI", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/powerbi.svg" },
            { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
            { name: "ELK Stack", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elasticsearch/elasticsearch-original.svg"}
        ]
    }
  ]

  return <>
    <Navbar />
    <main className="collection-page">
      <div className="portfolio-wrap">
        <header className="collection-header"><p className="eyebrow">Engineering toolkit</p><h1>Tech stack</h1><p>Languages, platforms and tools I use to build and operate products.</p></header>
        <div className="collection-grid">
          {techStackData.map(category => <article className="collection-card" key={category.title}>
            <h2>{category.title}</h2>
            <div className="tool-grid">{category.items.map(item => <div className="tool-item" key={item.name}>
              <img src={item.logo} alt="" width={32} height={32} loading="lazy" />
              <span>{item.name}</span>
            </div>)}</div>
          </article>)}
        </div>
      </div>
    </main>
  </>
}
