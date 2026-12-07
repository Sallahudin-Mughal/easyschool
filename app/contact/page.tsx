import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Book a demo",
  description:
    "Tell us about your school and our team will arrange a guided EasySchool demo for the modules your team will use.",
};

export default function Contact() {
  return (
    <main id="main" className="home contact-page">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="wrap contact-hero-grid">
          <div className="contact-hero-copy">
            <span className="eyebrow">Contact</span>
            <h1 id="contact-title">
              Talk to <em>us.</em>
            </h1>
            <p className="contact-lede">
              Tell us about your school and we will show you how EasySchool
              works — the modules, the roles, and the calm behind the scenes.
            </p>
          </div>
          <div className="contact-hero-aside">
            <img
              className="contact-hero-robot"
              src="/waving-robo.png"
              alt=""
              aria-hidden="true"
              width={320}
              height={320}
            />
          </div>
        </div>
      </section>

      <section
        className="home-section contact-demo"
        id="book-demo"
        aria-labelledby="demo-title"
      >
        <div className="wrap contact-demo-wrap">
          <div className="contact-intro">
            <span className="eyebrow">Book a demo</span>
            <h2 id="demo-title">Tell us about your school.</h2>
            <p>
              Fill in your details and our team will reach out to plan a demo at
              a time that suits you.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
