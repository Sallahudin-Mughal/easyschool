import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ClipboardListIcon,
  RocketIcon,
  UserPlusIcon,
} from "@/components/icons";
import { HomeHero } from "@/components/home-hero";
import { Features } from "@/components/features";
import { ModuleCatalogue } from "@/components/module-catalogue";
import { RolesGrid } from "@/components/roles-grid";
import { Pricing } from "@/components/pricing";
import { modules, roles } from "@/lib/catalogue";



export default function Home() {
  return (
    <main id="main" className="home">
      <HomeHero />

      <section className="metrics-band reveal" aria-label="EasySchool at a glance">
        <div className="wrap metrics-grid ">
          <div>
            <strong>24</strong>
            <span>modules in one workspace</span>
          </div>
          <div>
            <strong>6</strong>
            <span>role-based dashboards</span>
          </div>
          <div>
            <strong>2</strong>
            <span>apps, one school record</span>
          </div>
          <div>
            <strong>1</strong>
            <span>login for the whole school</span>
          </div>
        </div>
      </section>

      <section className="home-section modules-section" id="modules">
        <div className="wrap">
          <div className="section-head split reveal">
            <div>
              <span className="eyebrow">The full toolkit</span>
              <h2>One place for every school workflow.</h2>
            </div>
            <p>
              From the front gate to the fee counter, the same record follows
              the student - without a second spreadsheet.
            </p>
          </div>
          <ModuleCatalogue items={modules} />
        </div>
      </section>

      <Features />

      <section className="home-section roles-section" id="roles">
        <div className="wrap">
          <div className="section-head split reveal">
            <div>
              <span className="eyebrow">For your whole team</span>
              <h2>Every role gets its own front door.</h2>
            </div>
            <p>
              Six focused workspaces, with access shaped around each
              responsibility. No one sees more than their work needs.
            </p>
          </div>
          <RolesGrid items={roles} />
        </div>
      </section>

      <section className="home-section steps-section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Getting started</span>
            <h2>Three steps to a connected school.</h2>
            <p>
              Bring your people and everyday workflows into one place, a term at
              a time.
            </p>
          </div>
          <ol className="steps-list">
            <li className="reveal" style={{ ["--reveal-delay" as string]: "60ms" }}>
              <span className="step-num">01</span>
              <span className="step-icon">
                <ClipboardListIcon size={20} aria-hidden="true" />
              </span>
              <h3>Set up your school</h3>
              <p>
                Add school details, academic sessions, classes and your team.
              </p>
            </li>
            <li className="reveal" style={{ ["--reveal-delay" as string]: "140ms" }}>
              <span className="step-num">02</span>
              <span className="step-icon">
                <UserPlusIcon size={20} aria-hidden="true" />
              </span>
              <h3>Bring in your students</h3>
              <p>
                Organise student profiles, guardians and class assignments.
              </p>
            </li>
            <li className="reveal" style={{ ["--reveal-delay" as string]: "220ms" }}>
              <span className="step-num">03</span>
              <span className="step-icon">
                <RocketIcon size={20} aria-hidden="true" />
              </span>
              <h3>Start the school day</h3>
              <p>
                Record attendance, manage fees and keep families informed.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="home-section pricing-section" id="pricing">
        <div className="wrap">
          <div className="section-head split reveal">
            <div>
              <span className="eyebrow">Plans for your school</span>
              <h2>Simple pricing for your whole school.</h2>
            </div>
            <p>
              From a first classroom to a growing school network. Every plan
              starts with the same core, and yearly billing gives you two months
              free. Prices are draft reference points while commercial terms are
              finalised.
            </p>
          </div>
          <Pricing />
        </div>
      </section>



      <section className="cta-band">
        <div className="wrap">
          <div className="cta-panel reveal reveal-scale">
            <div className="cta-copy">
              <span className="eyebrow light">Your next term starts here</span>
              <h2>Bring your school together.</h2>
              <p>Less administrative work. More room for learning.</p>
            </div>
            <div className="cta-actions">
              <Link className="button light" href="/register-school?plan=trial">
                Start a free trial <ArrowUpRightIcon size={17} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link className="text-link light" href="/contact">
                Talk to sales <ArrowRightIcon size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <small>
                Local preview - registration is a review workflow. No payment is
                collected.
              </small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
