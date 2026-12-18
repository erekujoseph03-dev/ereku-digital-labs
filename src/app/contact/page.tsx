
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  Clock,
  Globe,
  CheckCircle2,
} from "lucide-react";

const emailAddress = "erekudigitallabs@gmail.com";
const whatsappNumber = "2349027497274";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const enquiry = `Hello Ereku Digital Labs!

My name is ${name}.
My email address is ${email}.
Project type: ${projectType}

Project details:
${message}

I would love to discuss this project with you.`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`;

    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="contact-page">

      {/* NAVIGATION */}
      <header className="contact-navbar">
        <Link href="/" className="contact-brand">
          <span className="contact-brand-symbol">E</span>
          <span className="contact-brand-text">
            EREKU DIGITAL LABS
            <small>IDEAS INTO TECHNOLOGY</small>
          </span>
        </Link>

        <nav className="contact-nav-links">
  <Link href="/">Home</Link>
  <Link href="/about">About</Link>
  <Link href="/services">Services</Link>
  <Link href="/portfolio">Portfolio</Link>
  <Link href="/founder">Founder</Link>
  <Link href="/contact" className="contact-nav-active">Contact</Link>
</nav>

        <a href={`mailto:${emailAddress}`} className="contact-nav-button">
          Let's Talk <ArrowRight size={16} />
        </a>
      </header>

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-glow" />

        <div className="contact-hero-content">
          <div className="contact-eyebrow">
            <span />
            GET IN TOUCH
          </div>

          <h1>
            LET'S BUILD
            <br />
            SOMETHING <span>GREAT.</span>
          </h1>

          <p>
            Every great digital product starts with a conversation.
            Tell us about your idea, your goals, or the challenge
            you're trying to solve. Let's explore what's possible.
          </p>

          <div className="contact-hero-note">
            <Sparkles size={18} />
            <span>Have an idea? Let's bring it to life.</span>
          </div>
        </div>

        <div className="contact-hero-visual">
          <div className="contact-orbit contact-orbit-one" />
          <div className="contact-orbit contact-orbit-two" />

          <div className="contact-visual-card">
            <div className="contact-visual-icon">
              <MessageCircle size={42} />
            </div>
            <span>YOUR NEXT IDEA</span>
            <h2>Starts with a conversation.</h2>
            <p>Let's create something meaningful together.</p>
            <div className="contact-visual-line" />
            <strong>EDL — EREKU DIGITAL LABS</strong>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS AND FORM */}
      <section className="contact-main-section">
        <div className="contact-section-heading">
          <span>LET'S CONNECT</span>
          <h2>
            We'd love to hear <em>from you.</em>
          </h2>
          <p>
            Have a project in mind? Reach out through any of our
            contact channels or send us a project enquiry.
          </p>
        </div>

        <div className="contact-content-grid">

          {/* CONTACT INFORMATION */}
          <div className="contact-information">
            <h3>Get in touch</h3>
            <p className="contact-information-intro">
              Whether you're a startup, entrepreneur, business owner,
              or someone with a great idea, we'd be happy to talk.
            </p>

            <a
              href={`mailto:${emailAddress}`}
              className="contact-detail-card"
            >
              <div className="contact-detail-icon">
                <Mail size={23} />
              </div>
              <div className="contact-detail-text">
                <span>EMAIL US</span>
                <strong>{emailAddress}</strong>
                <small>Send us your questions or project details.</small>
              </div>
              <ArrowRight size={19} className="contact-detail-arrow" />
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-detail-card"
            >
              <div className="contact-detail-icon whatsapp-icon">
                <MessageCircle size={23} />
              </div>
              <div className="contact-detail-text">
                <span>WHATSAPP</span>
                <strong>+234 902 749 7274</strong>
                <small>Chat with us directly on WhatsApp.</small>
              </div>
              <ArrowRight size={19} className="contact-detail-arrow" />
            </a>

            <div className="contact-detail-card contact-approach-card">
              <div className="contact-detail-icon">
                <Clock size={23} />
              </div>
              <div className="contact-detail-text">
                <span>OUR APPROACH</span>
                <strong>Ideas first. Solutions next.</strong>
                <small>Let's understand your vision before we build.</small>
              </div>
            </div>

            <div className="contact-side-note">
              <div className="contact-side-note-icon">
                <Globe size={25} />
              </div>
              <h3>Let's make technology work for you.</h3>
              <p>
                You don't need to have everything figured out.
                Share your idea with us and let's take it one step
                at a time.
              </p>
            </div>
          </div>

          {/* ENQUIRY FORM */}
          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span>START A PROJECT</span>
              <h3>Tell us about your idea.</h3>
              <p>
                Complete the form below and we'll prepare your
                enquiry in WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">

              <div className="contact-form-field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-project">Project type</label>
                <select
                  id="contact-project"
                  value={projectType}
                  onChange={(event) => setProjectType(event.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select a project type
                  </option>
                  <option value="Website Development">Website Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Web Application">Web Application</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Business Technology Solutions">
                    Business Technology Solutions
                  </option>
                  <option value="Consultation">Consultation</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-message">
                  Tell us about your project
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  placeholder="Describe your idea, what you need, or the problem you'd like us to solve..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </div>

              <button type="submit" className="contact-submit-button">
                Send Enquiry on WhatsApp
                <Send size={18} />
              </button>

              <p className="contact-form-disclaimer">
                <CheckCircle2 size={15} />
                Your message will open in WhatsApp for you to review and send.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="contact-final-cta">
        <div>
          <span>YOUR VISION. OUR NEXT PROJECT.</span>
          <h2>
            IDEAS TODAY.
            <br />
            <em>REAL APPS TOMORROW.</em>
          </h2>
          <p>
            Let's turn your next big idea into something real.
          </p>
        </div>

        <a href={`mailto:${emailAddress}`}>
          Start a Conversation
          <ArrowRight size={19} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="contact-footer">
        <div className="contact-footer-brand">
          <span className="contact-brand-symbol">E</span>
          <div>
            <strong>EREKU DIGITAL LABS</strong>
            <small>Ideas Today. Real Apps Tomorrow.</small>
          </div>
        </div>

        <div className="contact-footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
        </div>

        <p>© 2026 Ereku Digital Labs. All rights reserved.</p>
      </footer>

    </main>
  );
}
