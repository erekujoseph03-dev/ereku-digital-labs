
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Menu,
  Smartphone,
  Globe,
  ShoppingCart,
  HeartPulse,
  TrendingUp,
  Settings,
  Code2,
  Palette,
  ShieldCheck,
  Rocket,
  Lightbulb,
} from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Powerful Android and iOS applications built around your ideas.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive websites and web applications.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce & Logistics",
    description: "Digital shopping, marketplace and delivery solutions.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Solutions",
    description: "Technology that makes healthcare more accessible.",
  },
  {
    icon: TrendingUp,
    title: "Fintech & Investment",
    description: "Smart financial platforms, wallets and investment tools.",
  },
  {
    icon: Settings,
    title: "Custom Software",
    description: "Tailored digital products for unique business needs.",
  },
];

const process = [
  {
    icon: Lightbulb,
    title: "Discover",
    description: "Understand your idea, needs and goals.",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Create intuitive user experiences.",
  },
  {
    icon: Code2,
    title: "Build",
    description: "Develop clean, scalable applications.",
  },
  {
    icon: ShieldCheck,
    title: "Test",
    description: "Ensure quality and security.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "Deploy and support your product.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <Link href="/" className="brand">
          <span className="brand-symbol">
            E<span>DL</span>
          </span>
          <span className="brand-name">
            EREKU
            <small>DIGITAL LABS</small>
          </span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/founder">Founder</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <Link href="/contact" className="nav-cta">
          Let's Talk <ArrowRight size={17} />
        </Link>

        <button className="mobile-menu" aria-label="Menu">
          <Menu size={25} />
        </button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            SOFTWARE <i /> INNOVATION <i /> DIGITAL PRODUCTS
          </span>

          <h1>
            HAVE AN APP
            <span> IDEA?</span>
            LET'S BUILD IT.
          </h1>

          <div className="red-line" />

          <p className="hero-description">
            Your vision deserves more than an idea.
            We help individuals, startups and businesses
            turn ideas into powerful digital solutions.
          </p>

          <p className="hero-highlight">
            From concept to launch, we build the technology
            that moves your business forward.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="primary-btn">
              Start a Project <ArrowRight size={20} />
            </Link>

            <Link href="/portfolio" className="secondary-btn">
              Explore Our Work
            </Link>
          </div>

          <div className="platforms">
            <span>Android</span>
            <span>iOS</span>
            <span>Web Apps</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="floating-label label-one">
            01 / INNOVATION
          </div>

          <div className="floating-label label-two">
            BUILT FOR IMPACT
          </div>

          {/* SHOPPING APP MOCKUP */}
          
<div className="phone phone-back">
  <div className="phone-notch" />

  <div className="phone-screen">
    <span className="mock-logo">ShopNow.</span>

    <div className="mock-banner">
      <small>BETTER PRODUCTS</small>
      <strong>Better Living.</strong>
      <span>Discover more →</span>
    </div>

    <div className="mock-categories">
      <span>Fashion</span>
      <span>Electronics</span>
      <span>Home</span>
    </div>

    <div className="mock-products">
      <div className="product-tile fashion-tile">
        <span>👟</span>
        <small>Fashion</small>
      </div>

      <div className="product-tile electronics-tile">
        <span>💻</span>
        <small>Electronics</small>
      </div>

      <div className="product-tile home-tile">
        <span>🛋️</span>
        <small>Home</small>
      </div>
    </div>

  
  </div>
</div>


          {/* FINANCIAL APP MOCKUP */}
          
<div className="phone phone-front">
  <div className="phone-notch" />

  <div className="phone-screen">
    <div className="mock-welcome">
      Hello, Welcome!
    </div>

    <small>Your financial overview</small>

    <div className="balance-card">
      <small>Total Balance</small>
      <strong>₦250,000</strong>
      <span>Your money, managed smarter</span>
    </div>

    <div className="mock-actions">
      <span>↑<small>Send</small></span>
      <span>↓<small>Receive</small></span>
      <span>+<small>Top Up</small></span>
    </div>

    <strong className="transaction-title">
      Recent Activity
    </strong>

    <div className="transaction">
      <span>Money Received</span>
      <b>+₦50k</b>
    </div>

    <div className="transaction">
      <span>Payment</span>
      <b>-₦2k</b>
    </div>

  
  </div>
</div>


          <div className="visual-caption">
            <span>IDEAS TODAY.</span>
            <strong>REAL APPS TOMORROW.</strong>
          </div>
        </div>
      </section>

      {/* EDL OFFICIAL PROMOTIONAL BANNER */}
      <section className="edl-banner-section">
        <div className="edl-banner-container">
          <Image
            src="/images/edl-banner.png"
            alt="Ereku Digital Labs - Build Your App Idea with EDL"
            width={1600}
            height={900}
            priority
            className="edl-banner-image"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span>WHAT WE DO</span>
          <h2>
            Technology built around <em>your vision.</em>
          </h2>
          <p>
            We combine creativity, engineering and innovation
            to build solutions that make a difference.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon">
                  <Icon size={27} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <Link href="/services">
                  Explore service <ArrowRight size={15} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="process-section">
        <div className="section-heading">
          <span>HOW WE WORK</span>
          <h2>
            From idea to <em>impact.</em>
          </h2>
          <p>
            A clear process. A shared vision. A powerful result.
          </p>
        </div>

        <div className="process-grid">
          {process.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="process-card" key={item.title}>
                <div className="process-number">
                  0{index + 1}
                </div>

                <Icon size={30} />

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT CALL TO ACTION */}
      <section className="contact-banner">
        <div>
          <span>HAVE SOMETHING IN MIND?</span>
          <h2>Let's turn your idea into reality.</h2>
          <p>
            Your next big digital product starts with a conversation.
          </p>
        </div>

        <Link href="/contact" className="primary-btn">
          Book a Consultation <ArrowRight size={20} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <Link href="/" className="brand">
          <span className="brand-symbol">
            E<span>DL</span>
          </span>

          <span className="brand-name">
            EREKU
            <small>DIGITAL LABS</small>
          </span>
        </Link>

        <p>Ideas Today. Real Apps Tomorrow.</p>

        <span>
          © 2026 Ereku Digital Labs. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
