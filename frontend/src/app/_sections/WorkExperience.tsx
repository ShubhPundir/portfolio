import { Experience } from '@/components/projects/types'
import ExperiencePoints from '@/components/ui/ExperiencePoints'

const WorkExperience = () => {
  const experiences: Experience[] = [
    {
      title: "Technical Contractor",
      company: "Funded Family One",
      duration: "Jul 2026 - Present",
      description: (
        <ExperiencePoints
          points={[
            <>Perform functional and regression testing of website features and key trader journeys, documenting issues and verifying fixes.</>,
            <>Maintain the WordPress website, including content updates, theme and plugin maintenance, and page quality checks.</>,
            <>Review website changes across devices and browsers to support a consistent experience for traders.</>
          ]}
        />
      )
    },
    {
      title: "Freelancer",
      company: "Self Employed",
      duration: "Jan 2022 - May 2025",
      icon: "💼",
      link: "https://shubhpundir.github.io/portfolio/freelancing",
      description: (
        <ExperiencePoints
          points={[
            <>Worked with startups, SMEs across <strong>India, UK, Denmark, UAE, Ethiopia and Morrocco</strong> building dashboards, AI backend systems to optimize business and operational efficiency.</>,
            <>Developed <strong>ETL data pipelines</strong> for text preprocessing for <strong>Big Data</strong> for the use-cases of unifying unstructured messy data into structured formats for analytics, validate business hypothesis using keyword mapping and query resolving for greivances and SLA tracking.</>,
            <>Developed <strong>LLM support systems</strong> for customer service chatbots, whatsapp + slack integrations with CRM systems using low cost and low latency methodologies.</>
          ]}
        />
      )
    },
    {
      title: "Founding Software Engineer Member",
      company: "MYTL Technologies",
      duration: "Aug 2025 - Dec 2025",
      icon: "🚀",
      link: "http://bodhianalytics.in/",
      description: (
        <ExperiencePoints
          points={[
            <>Worked on the product of BodhiAnalytics and DIAL.ai for improving the call reliability and performance by refactoring the <strong>SIP communication stack</strong> into a production-grade microservice ecosystem using Drachtio and FreeSWITCH, improving call reliability for users.</>,
            <>Enhanced internal <strong>Analytics Engine</strong> by fine-tuning a <strong>BERT-based Intent Classifier</strong>, reducing redundant RAG calls by <strong>40%</strong> and improving intent detection accuracy for inbound knowledge base screening.</>,
            <>Optimized real-time call performance by reducing <strong>SIP latency by 30%</strong> through debugging and streamlining Redis Streams and WebSocket event handling for OpenAI&apos;s Realtime API integration.</>
          ]}
        />
      )
    },
    {
      title: "Data Engineering Intern",
      company: "VTPL: Vareli Tecsoft Pvt. Ltd.",
      duration: "Jun 2025 - Jul 2025",
      icon: "📊",
      link: "https://www.varelitecsoft.com/",
      description: (
        <ExperiencePoints
          points={[
            <>Analyzed service call transaction logs and developed a comprehensive dashboard using <strong>Tableau</strong>.</>,
            <>Translated client requirements into actionable specifications, leading to the successful development of multiple concept documents.</>,
            <>Developed a <strong>Django-based asset management framework</strong>, integrating <strong>Win32 API</strong> for device registration and software patch management.</>
          ]}
        />
      )
    },
    {
      title: "Machine Learning Engineer",
      company: "WDS: Wiz Digital Services",
      duration: "Jan 2024 - May 2024",
      icon: "🤖",
      link: "https://www.wizdigital.ie/",
      description: (
        <ExperiencePoints
          points={[
            <>Implemented <strong>NLU and NLP</strong> techniques on multiple clientele dataset to encrypt and safeguard sensitive information with an accuracy of <strong>92%</strong>.</>,
            <>Collaborated with cross functional teams to integrate <strong>privacy-preserving techniques</strong> seamlessly into legacy and existing systems.</>,
            <>Deployed end to end <strong>chatbot services</strong> and fine tuned open source <strong>LLMs</strong> to drive customer satisfaction close to <strong>75%</strong>.</>
          ]}
        />
      )
    },
    {
      title: "Junior Java Developer Intern",
      company: "TEN: The Entrepreneurship Network",
      duration: "Sep 2021 - Nov 2021",
      icon: "☕",
      link: "https://www.entrepreneurshipnetwork.net/",
      description: (
        <ExperiencePoints
          points={[
            <>Analyzed requirements and planned <strong>SRS</strong> for multi-media organizations.</>,
            <>Implemented <strong>REST APIs</strong> and optimized database queries for payment gateways via <strong>RazorPay</strong>.</>,
            <>Worked on performance improvements and bug fixes resolving to a <strong>20% improvement</strong> in backend lags.</>
          ]}
        />
      )
    }
  ]

  return <section id="work-experience" className="home-section featured-section">
    <div className="portfolio-wrap">
      <p className="eyebrow">Professional background</p>
      <h2>Work experience</h2>
      <div className="experience-list">
        {experiences.map(exp => <article className="experience-card" key={exp.company}>
          <div className="experience-heading"><div><h3>{exp.title}</h3><p>{exp.company}</p></div><span>{exp.duration}</span></div>
          {exp.description}
        </article>)}
      </div>
    </div>
  </section>
}

export default WorkExperience
