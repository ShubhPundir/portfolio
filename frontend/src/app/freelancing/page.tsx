'use client'

import Navbar from '@/components/Navbar'
import { type FreelanceProject } from '@/components/ui/Timeline'
import Link from 'next/link'
import { useState } from 'react'

type ClientProject = Omit<FreelanceProject, 'clientPrefix' | 'blurClientName'>

const projects: ClientProject[] = [
  {
    id: 12,
    company: "Funded Family One",
    title: "Technical contractor · Quality assurance and WordPress",
    clientName: "",
    location: "United States",
    date: "Jul 2026 – Present",
    techStack: ["WordPress", "Technical QA", "Web Operations"],
    description: "Provide technical quality assurance and manage the WordPress website for a proprietary trading firm.",
    impact: "Support reliable website journeys through functionality checks, content maintenance and coordination of fixes.",
    flag: "🇺🇸",
    countryCode: "us"
  },
  {
    id: 11,
    company: "Taleco",
    title: "Document intelligence and automated reporting",
    clientName: "Alice Ann",
    location: "Denmark",
    date: "February 2025",
    duration: "4 months",
    techStack: ["Langchain", "FastAPI", "QdrantDB", "ReactJS", "MongoDB"],
    description: "Developed AI workflows for bank reconciliation, document intelligence, tax preparation and accounts payable and receivable management.",
    impact: "Automated structured P&L, balance sheet, cash flow and management reports, improving reporting accuracy and operational efficiency.",
    flag: "🇩🇰",
    countryCode: "dk"
  },
  {
    id: 10,
    company: "Wiztel Ltd",
    title: "Customer operations and CRM",
    clientName: "Martin L. Sørensen",
    location: "Denmark",
    date: "December 2024",
    duration: "2 months",
    techStack: ["Python", "RASA", "PostgreSQL", "FastAPI"],
    description: "Built custom RAG powered voice agents that retrieve order information and answer customer inquiries in real time.",
    impact: "Enabled conversational support for routine inquiries and order updates, reducing the need for manual handling.",
    flag: "🇩🇰",
    countryCode: "dk"
  },
  {
    id: 9,
    company: "My CV creator",
    title: "Conversational infrastructure",
    clientName: "",
    location: "Abu Dhabi",
    date: "September 2024",
    duration: "2 months",
    techStack: ["RASA", "Cassandra", "BotPress", "NLU"],
    description: "Engineered core components for the interview platform, including the orchestration harness, live video and media streaming, and latency optimization.",
    impact: "Delivered a responsive mock interview experience with continuous conversational media.",
    flag: "",
    countryCode: "ae"
  },
  {
    id: 8,
    title: "E-commerce Sentiment Intelligence Pipeline",
    clientName: "Aisha Benali",
    location: "Morocco",
    date: "March 2024",
    duration: "2 months",
    techStack: ["Python", "Transformers", "BERT", "FastAPI", "React"],
    description: "Built a high-throughput sentiment analysis system for Shopify/Etsy stores. Focused on turning raw review noise into actionable product roadmaps for high-growth e-commerce brands.",
    impact: "Enabled real-time sentiment alerts, reducing response time by 70%. Enabling proactive issue resolution and boosting customer satisfaction metrics.",
    highlights: ["70% Faster Response", "50+ Brands"],
    flag: "🇲🇦",
    countryCode: "ma"
  },
  {
    id: 7,
    company: "Albatross Accounting",
    title: "BI and CRM reporting",
    clientName: "Mason Richards",
    location: "UK",
    date: "August 2023",
    duration: "1 months",
    techStack: ["Excel", "Python", "Pandas", "PowerBI"],
    description: "Developed and maintained BI dashboards and CRM reports, automating the underlying data workflows.",
    impact: "Improved client reporting and operational efficiency with actionable insights for business decisions.",
    flag: "🇬🇧",
    countryCode: "gb"
  },
  {
    id: 6,
    title: "Multi-Factor NLP & Financial Hypothesis Validation Study",
    clientName: "Kaml",
    location: "UK",
    date: "June 2023",
    duration: "2 months",
    techStack: ["Python", "BeautifulSoup", "yFinance", "Pandas", "NLTK"],
    description: "Architected a multi-outlet NLP extraction layer to validate complex market correlation hypotheses. Engineered resilient scrapers to capture sentiment and narratives across 15+ global news outlets, enabling data-driven factor analysis for a London finance study.",
    impact: "Successfully validated multiple market hypotheses correlating news sentiment with price action. Streamlined the factor analysis loop, reducing a 300+ hour manual research effort into a week of automated data crunching.",
    highlights: ["15+ Global News Outlets", "Hypothesis Validation", "Multi-Factor NLP"],
    flag: "🇬🇧",
    countryCode: "gb"
  },
  {
    id: 5,
    title: "Regional Sales Performance Analytics Cloud",
    clientName: "Ishaan V. Nakshatraj",
    location: "India",
    date: "May 2023",
    duration: "4 months",
    techStack: ["Excel", "Python", "Pandas", "R", "SAP", "SQL"],
    description: "Built a scalable analytics layer for regional sales data. Focused on reducing the time-to-insight for regional managers through automated data cleaning and visualization.",
    impact: "Reduction in regional reporting lag by 60%. Enabled data-driven territory expansion that resulted in 12% MoM revenue growth.",
    highlights: ["8% MoM Growth", "60% Faster Insights", "5 Regions"],
    flag: "🇮🇳",
    countryCode: "in"
  },
  {
    id: 4,
    title: "Transaction Log Analytics & Logstash Pipelines",
    clientName: "Francis O. Khalifa",
    location: "UAE",
    date: "February 2023",
    duration: "3 months",
    techStack: ["Power BI", "Logstash", "Pandas", "Cassandra"],
    description: "Engineered high-volume Logstash pipelines to ingest ticket transaction data. Optimized data flow from raw logs to executive-ready BI dashboards.",
    impact: "99.9% data integrity across 100k+ monthly transactions. Reduced business intelligence turnaround from days to minutes.",
    highlights: ["100k+ Txn/mo", "99.9% Integrity", "Real-time BI"],
    flag: "🇦🇪",
    countryCode: "ae"
  },
  {
    id: 3,
    title: "Health Intelligence ETL & Monitoring Dashboards",
    clientName: "Amber P.",
    location: "UK",
    date: "February 2023",
    duration: "4 months",
    techStack: ["Power BI", "Python (Pandas)", "Excel", "SQL"],
    description: "Designed and deployed health monitoring ETL pipelines. Focused on data precision and reliability for critical health analyst workflows.",
    impact: "Improved monthly reporting efficiency by 40%. Ensured 100% compliance in health trend tracking for UK-based health analysts.",
    highlights: ["40% Efficiency Gain", "100% Compliance", "Daily ETL"],
    flag: "🇬🇧",
    countryCode: "gb"
  },
  {
    id: 2,
    title: "Real Estate Market Intelligence Scraper",
    clientName: "Addi",
    location: "Ethiopia",
    date: "December 2022",
    duration: "1 months",
    techStack: ["Python", "BeautifulSoup", "ProxyMesh", "2Captcha"],
    description: "Built a resilient, periodic web scraping engine for Facebook Marketplace and Zillow. Engineered custom proxy rotation and captcha solving to ensure 24/7 data availability.",
    impact: "Captured daily pricing trends for 1000+ listings. Provided the data edge needed for a $500k real estate investment fund's market entry.",
    highlights: ["1000+ Daily Listings"],
    flag: "🇪🇹",
    countryCode: "et"
  },
  {
    id: 1,
    title: "QA System Log Analytics & Debugging Infrastructure",
    clientName: "Akande M. Eliott",
    location: "Morocco",
    date: "December 2022",
    duration: "3 months",
    techStack: ["Kibana", "R", "Excel"],
    description: "Developed a Kibana-based debugging environment for massive system test logs. Focused on reducing search friction for internal QA teams to speed up software release cycles.",
    impact: "Reduced test-cycle troubleshooting time by 40%. Automated root-cause analysis for 25% of recurring system failures.",
    highlights: ["40% Faster Debugging", "25% Auto-RCA", "Internal QA Scale"],
    flag: "🇲🇦",
    countryCode: "ma"
  }
]

const narratives: Record<number, { problem: string; approach: string; outcome: string }> = {
  12: { problem: "A proprietary trading firm needs a reliable, well maintained website for its users.", approach: "Perform functional and regression testing, document issues and verify fixes. Maintain WordPress content, themes and plugins, and review pages across browsers and devices.", outcome: "Support consistent website functionality and a smoother experience for traders." },
  11: { problem: "Financial reporting and reconciliation required substantial manual processing.", approach: "Developed AI workflows for bank reconciliation, document intelligence, tax preparation and accounts payable and receivable management.", outcome: "Automated structured P&L, balance sheet, cash flow and management reports, improving reporting accuracy and operational efficiency." },
  10: { problem: "E-commerce support teams handled repetitive inquiries and order status requests.", approach: "Built custom RAG powered voice agents that retrieve order information and answer customer inquiries in real time.", outcome: "Enabled conversational support for routine inquiries and order updates, reducing the need for manual handling." },
  9: { problem: "Mock interviews needed responsive media and realistic conversational timing.", approach: "Engineered core components for the interview platform, including the orchestration harness, live video and media streaming, and latency optimization.", outcome: "Delivered a responsive mock interview experience with continuous conversational media." },
  8: { problem: "Commerce teams struggled to act on customer feedback quickly.", approach: "Built a sentiment pipeline with Python, BERT and FastAPI to surface review trends.", outcome: "Reduced response time by 70% with real time alerts across 50+ brands." },
  7: { problem: "Client reporting depended on manual data workflows and fragmented CRM insights.", approach: "Developed and maintained BI dashboards and CRM reports, automating the underlying data workflows.", outcome: "Improved client reporting and operational efficiency with actionable insights for business decisions." },
  6: { problem: "Manual financial research made it difficult to evaluate market hypotheses.", approach: "Built NLP extraction and factor analysis workflows across news sources using Python and NLTK.", outcome: "Reduced a 300+ hour research effort to one week of automated analysis." },
  5: { problem: "Regional managers lacked timely sales data for territory decisions.", approach: "Automated data cleaning and built a regional analytics layer using Python, SQL and SAP.", outcome: "Reduced reporting lag by 60% and supported territory expansion." },
  4: { problem: "Ticket transaction reporting took days to reach business leaders.", approach: "Streamed transaction logs through Logstash into Power BI dashboards.", outcome: "Reduced reporting turnaround to minutes with 99.9% data integrity across 100k+ monthly transactions." },
  3: { problem: "Health analysts needed reliable, consistent monthly reporting.", approach: "Built daily ETL workflows with Python, SQL and Power BI to validate and present data.", outcome: "Improved reporting efficiency by 40%." },
  2: { problem: "An investment team needed current property prices to assess market entry.", approach: "Automated collection and organization of daily real estate listings with Python.", outcome: "Delivered pricing trends for 1,000+ daily listings to support a $500k fund's market assessment." },
  1: { problem: "QA teams spent too much time searching test logs for recurring failures.", approach: "Built a Kibana log analysis workspace with repeatable root cause reporting.", outcome: "Reduced troubleshooting time by 40% and automated analysis for 25% of recurring failures." }
}

const domains = [
  'Quality Assurance', 'Testing', 'Healthcare', 'Analytics', 'Financial Trading Systems',
  'Accounting Integrations', 'Applied AI Solutions', 'Voice Conversational Systems',
  'Financial Automation', 'Prop Trading'
]

const timeRegions = [
  { name: 'US Pacific (PST / PDT)', offsets: [-8, -7], label: 'GMT−8 / −7' },
  { name: 'US Eastern (EST / EDT)', offsets: [-5, -4], label: 'GMT−5 / −4' },
  { name: 'United Kingdom', offsets: [0, 1], label: 'GMT+0 / +1' },
  { name: 'North Africa (Morocco)', offsets: [0, 1], label: 'GMT+0 / +1' },
  { name: 'Central Europe (Denmark)', offsets: [1, 2], label: 'GMT+1 / +2' },
  { name: 'East Africa', offsets: [3], label: 'GMT+3' },
  { name: 'UAE', offsets: [4], label: 'GMT+4' },
  { name: 'South Asia (India)', offsets: [5.5], label: 'GMT+5:30' }
]

const timezoneMarkers = [
  { offset: -8, label: 'PST', position: 'top' },
  { offset: -5, label: 'EST', position: 'bottom' },
  { offset: 0, label: 'UK / Morocco', position: 'top' },
  { offset: 1, label: 'Central Europe', position: 'bottom' },
  { offset: 3, label: 'East Africa', position: 'top' },
  { offset: 4, label: 'UAE', position: 'bottom' },
  { offset: 5.5, label: 'South Asia', position: 'top' }
]

const scalePosition = (offset: number) => ((offset + 8) / 13.5) * 100
const timeZoneCount = timezoneMarkers.length

function countryFlag(code: string) {
  return code.toUpperCase().split('').map(letter =>
    String.fromCodePoint(127397 + letter.charCodeAt(0))
  ).join('')
}

const countries = Array.from(new Set(projects.map(project => project.countryCode).filter(Boolean)))
const domainCount = domains.length

export default function Freelancing() {
  const [query, setQuery] = useState('')
  const visible = projects.filter(project => {
    const text = [project.title, project.company, project.location, ...project.techStack].join(' ').toLowerCase()
    return text.includes(query.toLowerCase().trim())
  })
  return <>
    <Navbar />
    <main className="work-page">
      <div className="portfolio-wrap">
        <header className="work-header">
          <p className="eyebrow">Client engagements</p>
          <h1>Business problems. Measurable results.</h1>
          <p>Selected projects showing how I turn operational challenges into practical engineering solutions. Each engagement outlines the problem, the technical approach, and the reported outcome.</p>
          <Link className="primary-action" href="/#contact">Discuss your project →</Link>
        </header>
        <section className="portfolio-dashboard" aria-label="Portfolio overview">
          <div className="dashboard-heading"><p className="eyebrow">Portfolio overview</p><span>Across all engagements</span></div>
          <div className="dashboard-grid">
            {[
              { value: projects.length, label: 'Client engagements', detail: 'One per portfolio entry' },
              { value: domainCount, label: 'Business domains', detail: 'Across industries' },
              { value: countries.length, label: 'Countries', detail: 'International reach' },
              { value: timeZoneCount, label: 'GMT offsets', detail: 'Standard working hours' }
            ].map(metric => <div className="dashboard-metric" key={metric.label}>
              <strong>{metric.value}</strong><h2>{metric.label}</h2><p>{metric.detail}</p>
            </div>)}
          </div>
          <div className="dashboard-countries">
            {countries.map(code => <span key={code}>{countryFlag(code)} {new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase())}</span>)}
          </div>
          <div className="dashboard-domains">
            <h3>Business domains</h3>
            <div className="dashboard-countries">{domains.map(domain => <span key={domain}>{domain}</span>)}</div>
          </div>
          <section className="timezone-panel" aria-labelledby="timezone-heading">
            <h3 id="timezone-heading">Working time zones</h3>
            <p>Standard GMT offsets across working regions.</p>
            <div className="gmt-scroll">
              <div className="gmt-timeline" aria-label="Working regions by GMT offset">
                <div className="gmt-line" />
                {timezoneMarkers.map(marker => <div
                  className={`gmt-marker marker-${marker.position}`}
                  key={marker.offset}
                  style={{ left: scalePosition(marker.offset) + '%' }}
                >
                  <span className="gmt-point" />
                  <span className="gmt-label">
                    <strong>{marker.label}</strong>
                    <small>GMT{marker.offset < 0 ? '−' + Math.abs(marker.offset) : '+' + (marker.offset === 5.5 ? '5:30' : marker.offset)}</small>
                  </span>
                </div>)}
              </div>
            </div>
            <p className="gmt-note">Daylight saving and local rules can change these offsets seasonally.</p>
          </section>
        </section>
        <div className="work-toolbar">
          <h2>Project portfolio <span>({visible.length})</span></h2>
          <input aria-label="Search projects" placeholder="Search projects or technologies" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <div className="work-list">
          {visible.map(project => {
            const story = narratives[project.id]
            return <article className="work-card" key={project.id}>
              <div className="work-meta"><span>{project.countryCode ? countryFlag(project.countryCode) : ""} {project.location}</span><span>{project.date}</span></div>
              <h3 className="company-heading">{project.company || project.clientName || "Client engagement"}</h3>
              <p className="project-subtitle">{project.title}</p>
              {project.clientName && project.company && <p className="client-line">Contact · {project.clientName}</p>}
              <div className="story-grid">
                <div><h4>The challenge</h4><p>{story.problem}</p></div>
                <div><h4>What I delivered</h4><p>{story.approach}</p></div>
              </div>
              <div className="outcome"><h4>Business outcome</h4><p>{story.outcome}</p></div>
              <div className="tech-tags">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div>
            </article>
          })}
          {!visible.length && <p>No projects match your search. Try another term.</p>}
        </div>
      </div>
    </main>
  </>
}
