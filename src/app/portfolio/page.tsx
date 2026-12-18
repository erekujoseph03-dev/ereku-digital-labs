
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Video,
  ChartNoAxesCombined,
  MessagesSquare,
  ShieldCheck,
  Landmark,
  GraduationCap,
  Sparkles,
  Code2,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "NovaMeet",
    category: "Android Mobile Application",
    status: "Completed",
    statusType: "completed",
    previewImage: "/projects/novameet.png",
    icon: Video,
    description:
      "An online video conferencing and meeting platform that allows users to create virtual meeting rooms, invite participants, and communicate through real-time audio and video.",
    problem:
      "People need a reliable way to communicate and collaborate across different locations without physically meeting.",
    audience: "Students, lecturers, businesses, organisations and remote teams.",
    features: [
      "Virtual meeting room creation",
      "Meeting invitations and joining links",
      "Real-time audio and video communication",
      "Participant interaction",
      "Online classes and group discussions",
    ],
  },
  {
    number: "02",
    name: "Bizora",
    category: "Business Management",
    status: "Completed",
    statusType: "completed",
    liveUrl: "https://bizora-dun.vercel.app/",
    previewImage: "/projects/bizora.png",
    icon: ChartNoAxesCombined,
    description:
      "A business management and analytics platform designed to help business owners organise important information, monitor performance and understand their business activities.",
    problem:
      "Many businesses struggle to organise their operations and understand their financial and operational performance.",
    audience: "Entrepreneurs, startups, SMEs and established businesses.",
    features: [
      "Business information management",
      "Sales and revenue tracking",
      "Business performance monitoring",
      "Analytical dashboards",
      "Business insights",
    ],
  },
  {
    number: "03",
    name: "OmniConnect",
    category: "Unified Communication",
    status: "In Development",
    statusType: "development",
    previewImage: "/projects/omniconnect.png",
    icon: MessagesSquare,
    description:
      "A unified communication platform designed to bring different communication channels into one environment and simplify the way users manage conversations.",
    problem:
      "Managing messages across multiple applications can become difficult and time-consuming.",
    audience: "Individuals, businesses, customer-support teams and organisations.",
    features: [
      "Multiple communication channels",
      "Centralised conversation management",
      "Organised messages",
      "AI-assisted message management",
      "Simplified communication workflows",
    ],
  },
  {
    number: "04",
    name: "Nexus Social",
    category: "Social Protection Technology",
    status: "In Development",
    statusType: "development",
    previewImage: "/projects/nexus%20social.png",
    icon: ShieldCheck,
    description:
      "A digital social protection and beneficiary management platform designed to support informal-sector worker registration, beneficiary records and identity verification.",
    problem:
      "Many informal-sector workers lack proper documentation and access to structured social protection systems.",
    audience:
      "Informal-sector workers, vulnerable populations, government agencies and social protection organisations.",
    features: [
      "Informal-sector worker registration",
      "Beneficiary record management",
      "Identity verification support",
      "Social protection information management",
      "Beneficiary monitoring support",
    ],
  },
  {
    number: "05",
    name: "CivicBridge",
    category: "Civic & Social Technology",
    status: "Completed",
    statusType: "completed",
    liveUrl: "https://civicbridge-theta.vercel.app/",
    previewImage: "/projects/civicsbridge.png",
    icon: Landmark,
    description:
      "A civic technology project focused on digital solutions for public engagement and civic processes. More project details will be added as its capabilities are confirmed.",
    problem:
      "Digital tools can help make civic processes and interactions more accessible and organised.",
    audience: "Citizens, public institutions and relevant organisations.",
    features: [
      "Civic technology concepts",
      "Digital public engagement",
      "Organised civic processes",
      "Public-service accessibility",
    ],
  },
  {
    number: "06",
    name: "EduSafe",
    category: "Education & School Safety",
    status: "In Development",
    statusType: "development",
    previewImage: "/projects/edusafe.png",
    icon: GraduationCap,
    description:
      "An education and school-safety technology project designed to help schools organise safety information, report incidents and monitor safeguarding concerns.",
    problem:
      "Schools need better ways to identify, report and manage safety concerns affecting students and staff.",
    audience: "Schools, students, teachers, parents and school administrators.",
    features: [
      "School safety information management",
      "Safety incident reporting",
      "Safeguarding concern monitoring",
      "Communication with relevant stakeholders",
      "Support for safer learning environments",
    ],
  },
  {
    number: "07",
    name: "Kidda_Saint Entertainment",
    category: "Entertainment",
    status: "Live",
    statusType: "completed",
    liveUrl: "http://lustrous-muffin-15beff.netlify.app",
    previewImage: "/projects/kidda-saint.png",
    icon: Sparkles,
    description:
      "A live entertainment website developed to give Kidda_Saint Entertainment an online presence and showcase its digital identity.",
    problem:
      "Entertainment brands need an accessible online presence where audiences can discover their brand.",
    audience: "Kidda_Saint Entertainment and its online audience.",
    features: [
      "Entertainment brand presentation",
      "Online website presence",
      "Digital brand identity",
    ],
  },
];

export default function PortfolioPage() {
  return (
    <main className="portfolio-page">
      <nav className="navbar">
        <Link href="/" className="logo">
          EDL<span>.</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio" className="active">
            Portfolio
          </Link>
          <Link href="/founder">Founder</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <Link href="/contact" className="nav-button">
          Start a Project <ArrowRight size={16} />
        </Link>
      </nav>

      {/* PORTFOLIO HERO */}
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <span className="portfolio-eyebrow">
            <Sparkles size={15} /> OUR WORK & PROJECTS
          </span>

          <h1>
            IDEAS INTO
            <span> DIGITAL REALITY.</span>
          </h1>

          <p>
            Explore the digital products and technology projects
            we're building at Ereku Digital Labs. Each project
            represents our interest in solving real-world problems
            through technology.
          </p>

          <div className="portfolio-hero-actions">
            <Link href="#projects" className="portfolio-primary-btn">
              Explore Projects <ArrowRight size={17} />
            </Link>

            <Link href="/contact" className="portfolio-secondary-btn">
              Work With EDL
            </Link>
          </div>
        </div>

        <div className="portfolio-hero-visual">
          <div className="portfolio-visual-card">
            <div className="visual-card-top">
              <span>EDL / PROJECT SHOWCASE</span>
              <Code2 size={20} />
            </div>

            <div className="visual-card-center">
              <span className="visual-symbol">E</span>
              <h2>Building What's Next.</h2>
              <p>Ideas. Innovation. Technology.</p>
            </div>

            <div className="visual-card-bottom">
              <span>EREKU DIGITAL LABS</span>
              <span>2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO STATISTICS */}
      <section className="portfolio-stats">
        <div>
          <h2>07</h2>
          <p>Featured Projects</p>
        </div>

        <div>
          <h2>03</h2>
          <p>Completed Projects</p>
        </div>

        <div>
          <h2>03</h2>
          <p>In Development</p>
        </div>

        <div>
          <h2>03</h2>
          <p>Live Project Websites</p>
        </div>
      </section>

      {/* PROJECT CARDS */}
      <section className="portfolio-projects-section" id="projects">
        <div className="portfolio-section-heading">
          <div>
            <span className="section-label">SELECTED PROJECTS</span>
            <h2>
              What We're <span>Building.</span>
            </h2>
          </div>

          <p>
            A growing collection of digital ideas, products and
            technology solutions.
          </p>
        </div>

        <div className="portfolio-project-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                className="portfolio-project-card"
                key={project.name}
              >
                <div className="project-card-top">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <span
                    className={`project-status ${project.statusType}`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* PROJECT SCREENSHOT PREVIEW */}
                <div className="project-preview">
                  <Image
                    src={project.previewImage}
                    alt={`${project.name} project preview`}
                    width={720}
                    height={405}
                    className="project-preview-image"
                  />

                  <div className="project-preview-overlay">
  <span>
    {project.name === "NovaMeet" ? "APP PREVIEW" : "WEBSITE PREVIEW"}
  </span>
</div>
                </div>

                <div className="project-icon">
                  <Icon size={30} strokeWidth={1.7} />
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-card-footer">
                  <a href={`#project-${project.number}`}>
                    Explore Project <ArrowRight size={16} />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="live-project-link"
                    >
                      View Live Project <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROJECT DETAILS */}
      <section className="portfolio-details-section">
        <div className="portfolio-details-heading">
          <span className="section-label">BEHIND THE PROJECTS</span>

          <h2>
            Technology With <span>Purpose.</span>
          </h2>

          <p>
            Every project starts with a problem worth solving.
            Here's a closer look at the ideas behind our work.
          </p>
        </div>

        <div className="portfolio-detail-list">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                className="portfolio-detail-card"
                id={`project-${project.number}`}
                key={project.name}
              >
                <div className="detail-card-heading">
                  <div className="detail-project-icon">
                    <Icon size={26} />
                  </div>

                  <div>
                    <span>
                      {project.number} / {project.category}
                    </span>
                    <h3>{project.name}</h3>
                  </div>

                  <span
                    className={`project-status ${project.statusType}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="detail-description">
                  {project.description}
                </p>

                <div className="detail-information-grid">
                  <div>
                    <h4>THE PROBLEM</h4>
                    <p>{project.problem}</p>
                  </div>

                  <div>
                    <h4>WHO IT SERVES</h4>
                    <p>{project.audience}</p>
                  </div>
                </div>

                <div className="detail-features">
                  <h4>PROJECT CAPABILITIES</h4>

                  <div className="detail-feature-list">
                    {project.features.map((feature) => (
                      <span key={feature}>
                        <span className="feature-dot" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {project.liveUrl && (
                  <div className="detail-live-link">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Live Website <ExternalLink size={16} />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="portfolio-cta">
        <div>
          <span className="section-label">
            HAVE SOMETHING IN MIND?
          </span>

          <h2>
            Your Idea Could Be
            <span> Our Next Project.</span>
          </h2>

          <p>
            Let's discuss your idea and explore how technology
            can help bring it to life.
          </p>
        </div>

        <Link href="/contact" className="portfolio-primary-btn">
          Let's Talk <ArrowRight size={18} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <Link href="/" className="logo">
          EDL<span>.</span>
        </Link>

        <p>Ideas Today. Real Apps Tomorrow.</p>

        <span>
          © 2026 Ereku Digital Labs. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
