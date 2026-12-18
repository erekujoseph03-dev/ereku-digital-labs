
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Code2,
  Lightbulb,
  Rocket,
  Globe,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

const projects = [
  {
    name: "Bizora",
    description: "A business management and analytics platform.",
    url: "https://bizora-dun.vercel.app/",
  },
  {
    name: "CivicBridge",
    description: "A civic technology platform built to support digital engagement.",
    url: "https://civicbridge-theta.vercel.app/",
  },
  {
    name: "Kidda_Saint Entertainment",
    description: "An entertainment-focused digital project.",
    url: "http://lustrous-muffin-15beff.netlify.app",
  },
];

export default function FounderPage() {
  return (
    <main className="founder-page">
      <header className="founder-navbar">
        <Link href="/" className="founder-brand">
          <span className="founder-brand-mark">EDL</span>
          <span>Ereku Digital Labs</span>
        </Link>

        <nav className="founder-nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/founder" className="active">Founder</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link href="/contact" className="founder-nav-cta">
          Let's Talk <ArrowRight size={16} />
        </Link>
      </header>

      <section className="founder-hero">
        <div className="founder-hero-content">
          <span className="founder-eyebrow">
            <span /> MEET THE FOUNDER
          </span>

          <h1>
            The Mind Behind
            <span> Ereku Digital Labs.</span>
          </h1>

          <h2>Ereku Joseph</h2>
          <p className="founder-role">
            Founder & Lead Developer
          </p>

          <p className="founder-intro">
            Passionate about technology, creative problem-solving and
            building digital experiences that turn ideas into reality.
            My mission is to create meaningful technology that helps
            individuals, businesses and organisations move forward.
          </p>

          <div className="founder-hero-actions">
            <Link href="/portfolio" className="founder-primary-btn">
              Explore Our Work <ArrowRight size={17} />
            </Link>

            <a
              href="https://ereku-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="founder-outline-btn"
            >
              Personal Portfolio <ExternalLink size={16} />
            </a>
          </div>
        </div>

        <div className="founder-visual">
          <div className="founder-visual-card">
            <div className="founder-visual-icon">
              <Code2 size={54} />
            </div>
            <span>IDEAS INTO TECHNOLOGY</span>
            <h3>Building Tomorrow, Today.</h3>
            <p>Creativity. Technology. Innovation.</p>
          </div>
          <div className="founder-visual-accent" />
        </div>
      </section>

      <section className="founder-about">
        <div className="founder-section-heading">
          <span>MY STORY</span>
          <h2>Technology Driven by Purpose.</h2>
        </div>

        <p>
          I am Ereku Joseph, the founder of Ereku Digital Labs.
          I believe technology is more than writing code; it is
          about identifying problems, developing practical solutions
          and creating experiences that make a difference.
        </p>

        <p>
          Through Ereku Digital Labs, I am building a technology
          brand focused on software development, digital innovation
          and turning creative ideas into functional digital products.
        </p>
      </section>

      <section className="founder-skills">
        <div className="founder-section-heading">
          <span>WHAT I DO</span>
          <h2>Areas of Focus.</h2>
        </div>

        <div className="founder-skill-grid">
          <article className="founder-skill-card">
            <Code2 size={30} />
            <h3>Software Development</h3>
            <p>Building functional digital products and software solutions.</p>
          </article>

          <article className="founder-skill-card">
            <Globe size={30} />
            <h3>Web Development</h3>
            <p>Creating modern, responsive and engaging websites.</p>
          </article>

          <article className="founder-skill-card">
            <Lightbulb size={30} />
            <h3>Digital Innovation</h3>
            <p>Transforming ideas into practical technology solutions.</p>
          </article>

          <article className="founder-skill-card">
            <Rocket size={30} />
            <h3>Product Development</h3>
            <p>Developing digital products with real-world potential.</p>
          </article>
        </div>
      </section>

      <section className="founder-projects">
        <div className="founder-section-heading">
          <span>SELECTED WORK</span>
          <h2>Some Projects I've Built.</h2>
        </div>

        <div className="founder-project-grid">
          {projects.map((project) => (
            <article className="founder-project-card" key={project.name}>
              <div className="founder-project-icon">
                <BriefcaseBusiness size={25} />
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Live Project <ExternalLink size={15} />
              </a>
            </article>
          ))}
        </div>

        <a
          href="https://ereku-portfolio.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="founder-all-projects"
        >
          Explore My Personal Portfolio <ArrowRight size={17} />
        </a>
      </section>

      <section className="founder-vision">
        <Lightbulb size={34} />
        <span>MY VISION</span>
        <h2>Ideas Today. Real Apps Tomorrow.</h2>
        <p>
          Building technology that inspires progress,
          solves problems and creates opportunities.
        </p>
        <Link href="/contact">
          Let's Build Something Together <ArrowRight size={17} />
        </Link>
      </section>

      <footer className="founder-footer">
        <p>© 2026 Ereku Digital Labs. All rights reserved.</p>
        <a href="mailto:erekudigitallabs@gmail.com">
          <Mail size={15} /> Get in Touch
        </a>
      </footer>
    </main>
  );
}
