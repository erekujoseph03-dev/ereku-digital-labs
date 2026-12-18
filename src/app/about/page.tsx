
import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  Target,
  Rocket,
  Heart,
  Code2,
  ShieldCheck,
  Users,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We explore creative ideas and practical technology to develop meaningful digital solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Quality",
    description:
      "We value thoughtful design, reliable development and attention to detail in every project.",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "We approach every idea with curiosity, dedication and a genuine desire to create something useful.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We believe the best digital products come from understanding and working closely with people.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <nav className="navbar">
        <Link href="/" className="brand">
          <span className="brand-symbol">E<span>DL</span></span>
          <span className="brand-name">
            EREKU
            <small>DIGITAL LABS</small>
          </span>
        </Link>

        <div className="nav-links">
  <Link href="/">Home</Link>
  <Link href="/about" className="active">About</Link>
  <Link href="/services">Services</Link>
  <Link href="/portfolio">Portfolio</Link>
  <Link href="/founder">Founder</Link>
  <Link href="/contact">Contact</Link>
</div>

        <Link href="/contact" className="nav-cta">
          Let's Talk <ArrowRight size={17} />
        </Link>
      </nav>

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            <Sparkles size={15} /> GET TO KNOW EDL
          </span>

          <h1>
            We turn bold ideas into
            <span> digital possibilities.</span>
          </h1>

          <p>
            We are Ereku Digital Labs — a growing independent
            digital brand driven by creativity, technology
            and a passion for building useful digital products.
          </p>

          <Link href="/contact" className="primary-btn">
            Work With Us <ArrowRight size={19} />
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-orbit orbit-one" />
          <div className="about-orbit orbit-two" />
          <div className="about-logo-card">
            <span className="about-logo">E<span>DL</span></span>
            <strong>EREKU DIGITAL LABS</strong>
            <small>IDEAS TODAY. REAL APPS TOMORROW.</small>
          </div>
          <span className="about-floating-text">CREATIVITY × TECHNOLOGY</span>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-section-label">OUR STORY</div>

        <div className="about-story-grid">
          <div>
            <h2>
              Every great product
              starts with an <em>idea.</em>
            </h2>
          </div>

          <div className="about-story-text">
            <p>
              Ereku Digital Labs was created around a simple belief:
              technology should help people turn their ideas into
              something practical, valuable and meaningful.
            </p>

            <p>
              We are building an independent digital brand focused
              on websites, mobile applications and custom software
              solutions. Our journey is one of continuous growth,
              learning, experimentation and purposeful creation.
            </p>

            <p>
              We want to work with individuals, entrepreneurs,
              startups and businesses who have ideas worth bringing
              to life.
            </p>

            <p>
              We may be growing, but our ambition is clear:
              to create digital experiences that make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-vision-section">
        <article className="mission-card">
          <div className="mission-icon">
            <Target size={30} />
          </div>
          <span>OUR MISSION</span>
          <h2>Make technology work for ideas.</h2>
          <p>
            To help individuals and businesses transform ideas
            into accessible, practical and well-designed digital
            solutions through creativity and technology.
          </p>
        </article>

        <article className="vision-card">
          <div className="mission-icon">
            <Rocket size={30} />
          </div>
          <span>OUR VISION</span>
          <h2>Build possibilities without limits.</h2>
          <p>
            To grow into a trusted digital technology brand
            recognised for innovation, thoughtful development
            and meaningful contributions to the digital world.
          </p>
        </article>
      </section>

      {/* OUR VALUES */}
      <section className="about-values-section">
        <div className="about-section-heading">
          <span>WHAT GUIDES US</span>
          <h2>Our values shape <em>our work.</em></h2>
          <p>
            The principles that guide how we approach ideas,
            projects and relationships.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article className="about-value-card" key={value.title}>
                <div className="about-value-icon">
                  <Icon size={27} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="about-approach">
        <div className="about-approach-icon">
          <Code2 size={38} />
        </div>

        <div>
          <span>OUR APPROACH</span>
          <h2>Start with the problem. Build with purpose.</h2>
          <p>
            We believe good technology is more than attractive
            screens and lines of code. It should understand
            real needs, solve real problems and create
            experiences people enjoy using.
          </p>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="founder-section">
        <div className="founder-mark">EDL</div>

        <div className="founder-content">
          <span>THE PERSON BEHIND THE BRAND</span>
          <h2>Built with ambition. Growing with purpose.</h2>
          <p>
            Ereku Digital Labs is an independent brand founded
            on a passion for technology, creativity and digital
            innovation. Its journey is guided by a commitment
            to learning, building and creating opportunities
            through technology.
          </p>
          <p className="founder-role">
            Founder &amp; Lead Developer
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">
        <span>YOUR IDEA DESERVES A START</span>
        <h2>Have an idea? Let's build something meaningful.</h2>
        <p>
          Every great digital product begins with a conversation.
          Tell us what you're thinking.
        </p>
        <Link href="/contact" className="primary-btn">
          Start a Conversation <ArrowRight size={19} />
        </Link>
      </section>

      <footer className="footer">
        <Link href="/" className="brand">
          <span className="brand-symbol">E<span>DL</span></span>
          <span className="brand-name">
            EREKU
            <small>DIGITAL LABS</small>
          </span>
        </Link>

        <p>Ideas Today. Real Apps Tomorrow.</p>
        <span>© 2026 Ereku Digital Labs. All rights reserved.</span>
      </footer>
    </main>
  );
}
