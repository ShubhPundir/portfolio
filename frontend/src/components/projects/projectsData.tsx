import { Project, TAGS } from './types'

export const projects: Project[] = [
  {
    name: "MUDDA",
    problem: "Residents need a clear way to report civic issues and follow their resolution, while administrators need to manage reports consistently.",
    description: "MUDDA is a civic engagement platform designed to make public issues easier to report, track, and resolve. I built a full stack platform that connects community reporting with administrative workflows and uses an AI workflow engine to automate issue handling. The goal is to improve transparency and accountability throughout the resolution process.",
    tags: [TAGS.FULL_STACK, TAGS.NLP, TAGS.ML_DL, TAGS.CV],
    repoLink: "https://github.com/Cipher3003/Mudda",
    favorite: true,
  },
  {
    name: "Music Recommendation Engine",
    problem: "Music discovery benefits from recommendations that account for a song’s sound and meaning alongside its metadata.",
    description: "Built a music recommendation engine that combines audio and text signals to support personalized music discovery. The system works with WAV recordings, waveforms, track metadata, lyrics, and sentiment scores to capture different aspects of a song and generate more relevant recommendations.",
    tags: [TAGS.ML_DL, TAGS.ANALYTICS, TAGS.WEB_SCRAPING, TAGS.NLP],
    repoLink: "https://github.com/ShubhPundir/Music-Recommendation-Engine",
    favorite: true,
  },
  {
    name: "Find-DB",
    problem: "Understanding how databases store, retrieve and distribute data requires exploring indexing and distributed storage in practice.",
    description: "Built Find-DB as a lightweight database system to explore how data storage and retrieval work under the hood. It supports create, read, update, and delete operations, uses B+ trees for efficient searches, and includes sharding and replication to explore how data can be distributed across nodes.",
    tags: [TAGS.FULL_STACK, TAGS.VANILLA_PROGRAMMING],
    repoLink: "https://github.com/ShubhPundir/Find-DB",
  },
  {
    name: "PII DeIdentification",
    problem: "Text datasets can contain personal information that limits their usefulness for analysis and sharing.",
    description: "Developed a system to identify and mask personally identifiable information in text. The project uses named entity recognition and deep learning to detect information such as names, addresses, phone numbers, and social security numbers while retaining useful surrounding context for analysis.",
    tags: [TAGS.NLP, TAGS.ML_DL],
    repoLink: "https://github.com/ShubhPundir/PII-deIdentification",
  },
]
