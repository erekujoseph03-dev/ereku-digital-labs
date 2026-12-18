
import Link from "next/link";
import {
  ArrowRight,
  Smartphone,
  Globe,
  ShoppingCart,
  HeartPulse,
  Wallet,
  Code2,
  CheckCircle2,
  Lightbulb,
  Palette,
  Rocket,
  MessageCircle,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Turn your idea into a mobile experience. We can help plan and develop applications designed for Android and iOS users.",
    solutions: [
      "Business and productivity applications",
      "Customer-facing mobile applications",
      "Booking and service applications",
      "Mobile application interfaces",
    ],
    ideal: "Entrepreneurs, startups and businesses looking to reach customers through mobile applications.",
  },
  {
    number: "02",
    icon: Globe,
    title: "Website & Web Application Development",
    description:
      "Establish a strong digital presence with modern websites and web applications designed around your goals.",
    solutions: [
      "Business and company websites",
      "Portfolio and personal websites",
      "Web-based platforms and dashboards",
      "Responsive website experiences",
    ],
    ideal: "Businesses, professionals, organisations and individuals who want a professional online presence.",
  },
  {
    number: "03",
    icon: ShoppingCart,
    title: "E-commerce & Logistics Solutions",
    description:
      "Explore digital solutions that help businesses present products, manage online shopping experiences and coordinate services.",
    solutions: [
      "Online shopping platforms",
      "Product catalogues and marketplaces",
      "Order management interfaces",
      "Delivery and logistics platform concepts",
    ],
    ideal: "Retailers, entrepreneurs, online sellers and businesses exploring digital commerce.",
  },
  {
    number: "04",
    icon: HeartPulse,
    title: "Healthcare Technology Solutions",
    description:
      "Explore technology-driven experiences that can make healthcare information and services easier to access.",
    solutions: [
      "Healthcare information websites",
      "Appointment and booking interfaces",
      "Patient-facing digital experiences",
      "Healthcare management platform concepts",
    ],
    ideal: "Healthcare entrepreneurs, clinics and organisations exploring digital healthcare solutions.",
  },
  {
    number: "05",
    icon: Wallet,
    title: "Fintech & Financial Applications",
    description:
      "Plan and develop digital financial experiences with a focus on usability, clarity and responsible product design.",
    solutions: [
      "Financial dashboard interfaces",
      "Personal finance application concepts",
      "Wallet and payment interface concepts",
      "Investment information platforms",
    ],
    ideal: "Startups and businesses exploring financial technology products.",
  },
  {
    number: "06",
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Every business has different needs. We can help translate specific requirements into tailored software solutions.",
    solutions: [
      "Business workflow applications",
      "Management system concepts",
      "Custom web-based tools",
      "Digital process automation solutions",
    ],
    ideal: "Businesses and individuals who need a digital solution designed around a specific problem.",
  },
];

const steps = [
  {
    icon: Lightbulb,
    title: "Share Your Idea",
    description: "Tell us what you want to build and the problem you want to solve.",
  },
  {
    icon: Palette,
    title: "Plan Your Project",
    description: "We discuss requirements, possible features, scope and direction.",
  },
  {
    icon: Code2,
    title: "Develop Your Solution",
    description: "The agreed solution moves into design and development.",
  },
  {
    icon: Rocket,
    title: "Review & Launch",
    description: "We review the result together and plan the next steps.",
  },
];

export default function ServicesPage() {
  return (
    <main className="services-page">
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
  <Link href="/about">About</Link>
  <Link href="/services" className="active">Services</Link>
  <Link href="/portfolio">Portfolio</Link>
  <Link href="/founder">Founder</Link>
  <Link href="/contact">Contact</Link>
</div>
        <Link href="/contact" className="nav-cta">
          Let's Talk <ArrowRight size={17} />
        </Link>
      </nav>

      {/* SERVICES HERO */}
      <section className="services-hero">
        <span className="services-eyebrow">WHAT EDL CAN HELP YOU BUILD</span>

        <h1>
          Digital solutions for
          <span> ideas that matter.</span>
        </h1>

        <p>
          From websites and mobile applications to custom software,
          we help individuals and businesses explore technology
          that solves problems and creates opportunities.
        </p>

        <div className="services-hero-actions">
          <Link href="/contact" className="primary-btn">
            Discuss Your Project <ArrowRight size={19} />
          </Link>
          <a href="#our-services" className="services-text-link">
            Explore Services ↓
          </a>
        </div>

        <div className="services-hero-decoration">
          <span>IDEAS</span>
          <span>+</span>
          <span>TECHNOLOGY</span>
          <span>=</span>
          <span className="red-text">POSSIBILITIES</span>
        </div>
      </section>

      {/* SERVICE INTRO */}
      <section className="services-intro" id="our-services">
        <div>
          <span className="services-section-label">OUR EXPERTISE AREAS</span>
          <h2>
            Technology should solve
            <em> real problems.</em>
          </h2>
        </div>

        <p>
          Every project starts with understanding what you need.
          Explore our service areas and discover how we can work
          together to shape your next digital product.
        </p>
      </section>

      {/* SERVICES LIST */}
      <section className="services-detail-list">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article className="service-detail-card" key={service.number}>
              <div className="service-detail-top">
                <span className="service-detail-number">{service.number}</span>
                <div className="service-detail-icon">
                  <Icon size={30} />
                </div>
              </div>

              <div className="service-detail-content">
                <h2>{service.title}</h2>
                <p className="service-detail-description">
                  {service.description}
                </p>

                <div className="service-solutions">
                  <h3>WHAT WE CAN EXPLORE</h3>

                  <ul>
                    {service.solutions.map((solution) => (
                      <li key={solution}>
                        <CheckCircle2 size={17} />
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-ideal">
                  <strong>WHO IT'S FOR</strong>
                  <p>{service.ideal}</p>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="service-detail-link"
                >
                  Discuss this service <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      {/* WORKING PROCESS */}
      <section className="services-process">
        <div className="services-process-heading">
          <span>HOW WE APPROACH PROJECTS</span>
          <h2>
            A simple journey from
            <em> idea to execution.</em>
          </h2>
          <p>
            We believe every successful project starts with a
            conversation and a clear understanding of the goal.
          </p>
        </div>

        <div className="services-process-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article className="services-process-card" key={step.title}>
                <span className="services-step-number">
                  0{index + 1}
                </span>
                <Icon size={29} />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROJECT CTA */}
      <section className="services-cta">
        <div className="services-cta-icon">
          <MessageCircle size={32} />
        </div>

        <span>HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's discuss what
          <em> we can build together.</em>
        </h2>

        <p>
          You don't need to have every detail figured out.
          Start with your idea, and let's explore the possibilities.
        </p>

        <Link href="/contact" className="primary-btn">
          Start a Project <ArrowRight size={19} />
        </Link>
      </section>

      {/* FOOTER */}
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
