import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CheckCircleIcon } from "@/components/icons";
import { HomeHeroVisual } from "./home-hero-visual";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-title-accent">
              Run your whole
              <br />
              school from one
            </span>
            <br />
            <em>calm place.</em>
          </h1>
          <p className="hero-lede">
            One login gives your office, classrooms and families the same
            record — with 24 modules, six role-based dashboards and a parent
            app.
          </p>
          <div className="hero-actions">
            <span className="demo-cta-attention">
              <Link className="button button-3d demo-cta-button" href="/contact">
                Book a demo <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </span>
            <a className="text-link" href="#modules">
              Explore the 24 modules <ArrowRightIcon size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-points">
            <li>
              <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> QR attendance
            </li>
            <li>
              <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Fees in PKR
            </li>
            <li>
              <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Parent app
            </li>
          </ul>
        </div>
        <div className="hero-visual">
          <HomeHeroVisual />
        </div>
      </div>

      <div className="madefor-band" aria-label="Who EasySchool is for">
        <div className="wrap">
          <p className="madefor-title">Made for every kind of school in Pakistan</p>
        </div>
        <div className="madefor-marquee">
          <div className="madefor-track">
            <div className="madefor-group">
              {["Primary & high schools", "Academies & coaching centres", "Colleges", "Madrasas & institutes", "School groups", "Primary & high schools", "Academies & coaching centres", "Colleges", "Madrasas & institutes", "School groups"].map((label, index) => (
                <span className="madefor-pill" key={`a-${label}-${index}`}>
                  {label}
                </span>
              ))}
            </div>
            <div className="madefor-group" aria-hidden="true">
              {["Primary & high schools", "Academies & coaching centres", "Colleges", "Madrasas & institutes", "School groups", "Primary & high schools", "Academies & coaching centres", "Colleges", "Madrasas & institutes", "School groups"].map((label, index) => (
                <span className="madefor-pill" key={`b-${label}-${index}`}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
