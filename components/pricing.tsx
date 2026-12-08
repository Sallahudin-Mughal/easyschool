"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  TagPriceIcon,
} from "@/components/icons";
import {
  plans,
  planDetails,
  formatPrice,
  planPrice,
  type Billing,
} from "@/lib/plans";

const coreFeatures = [
  "Student records and guardian links",
  "QR and manual attendance",
  "Fee structures and automatic invoices",
  "Payment verification and receipts",
  "Exams, marks and report cards",
  "Timetable and class schedules",
  "Announcements and notifications",
  "Staff, salary and payroll records",
  "Reports and data exports",
  "Role-based dashboards",
];

const assurances = [
  "24 modules in the catalogue",
  "Six role-based dashboards",
  "Fee invoices in PKR",
  "Browser and installable mobile app",
];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

/** Counts from zero the first time the cards are seen, then between prices. */
function CountUp({ value, play }: { value: number; play: boolean }) {
  const [display, setDisplay] = useState(value);
  const current = useRef(value);
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (!play) {
      current.current = value;
      setDisplay(value);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = hasPlayed.current ? current.current : 0;
    hasPlayed.current = true;

    if (reduced) {
      current.current = value;
      setDisplay(value);
      return;
    }

    let frame = 0;
    const started = performance.now();
    const duration = 700;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(from + (value - from) * eased);
      current.current = next;
      setDisplay(next);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        current.current = value;
        setDisplay(value);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, play]);

  return <span className="plan-count">{display.toLocaleString("en-PK")}</span>;
}

function planOffer(
  id: (typeof plans)[number]["id"],
  kind: "trial" | "yearly" | "custom",
) {
  if (kind === "trial") {
    return {
      label: "Trial",
      strike: null,
      value: "No payment today",
      tag: "30 days",
    };
  }
  if (kind === "custom") {
    return {
      label: "Quote",
      strike: null,
      value: "Scoped to your network",
      tag: "Custom",
    };
  }
  const monthly = planPrice(id, "monthly");
  const yearly = planPrice(id, "yearly");
  if (monthly === null || yearly === null || monthly === 0) {
    return { label: "Yearly", strike: null, value: "Two months free", tag: "Save" };
  }
  return {
    label: "Yearly",
    strike: formatPrice(monthly * 12),
    value: `${formatPrice(yearly)} / yr`,
    tag: "2 months free",
  };
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const { ref: gridRef, inView } = useInView<HTMLDivElement>();

  return (
    <>
      <div className="pricing-toolbar reveal">
        <div className="pricing-switch" role="group" aria-label="Billing period">
          <button
            type="button"
            aria-pressed={billing === "monthly"}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={billing === "yearly"}
            onClick={() => setBilling("yearly")}
          >
            Yearly <span>2 months free</span>
          </button>
        </div>
        <p className="pricing-note">
          Draft reference pricing — not a confirmed offer.
        </p>
      </div>

      <div className="pricing-grid" id="pricing-grid" ref={gridRef}>
        {plans.map((plan, index) => {
          const featured = plan.id === "standard";
          const wide = plan.id === "enterprise";
          const detail = planDetails[plan.id];
          const amount = planPrice(plan.id, billing);
          const offer = planOffer(plan.id, detail.offer);

          return (
            <article
              key={plan.id}
              className={`plan-card ${featured ? "is-featured" : ""} ${
                wide ? "is-wide" : ""
              } reveal`}
              style={{ ["--reveal-delay" as string]: `${index * 80}ms` }}
            >
              {featured && <span className="plan-badge">Most schools</span>}

              <div className="plan-head">
                <span className="plan-name">{plan.name}</span>

                <div className="plan-price">
                  {amount === null ? (
                    <strong className="plan-amount">Custom</strong>
                  ) : amount === 0 ? (
                    <strong className="plan-amount">Free</strong>
                  ) : (
                    <strong className="plan-amount">
                      <span className="plan-currency">PKR</span>
                      <CountUp value={amount} play={inView} />
                    </strong>
                  )}
                  <span>
                    {amount === null
                      ? "scoped with our team"
                      : amount === 0
                        ? "for 30 days"
                        : `/${billing === "yearly" ? "yr" : "mo"}`}
                  </span>
                </div>

                <small className="plan-caption">{detail.range}</small>
                <p className="plan-desc">{plan.description}</p>

                <div className={`plan-offer is-${detail.offer}`}>
                  <span className="plan-offer-k">{offer.label}</span>
                  <em>{offer.tag}</em>
                  <span className="plan-offer-row">
                    {offer.strike && <s>{offer.strike}</s>}
                    <b>{offer.value}</b>
                  </span>
                </div>
              </div>

              <div className="plan-body">
                <span className="plan-list-title">Included</span>
                <ul className="plan-list">
                  {detail.included.map((item) => {
                    const carried = item.startsWith("Everything in");
                    return (
                      <li key={item} className={carried ? "is-carry" : undefined}>
                        <CheckCircleIcon
                          size={14}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    );
                  })}
                </ul>
                <Link
                  className="button plan-cta"
                  href={
                    wide
                      ? "/contact"
                      : `/register-school?plan=${plan.id}&billing=${billing}`
                  }
                >
                  {detail.cta}
                  <ArrowUpRightIcon
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="pricing-offer reveal">
        <span className="pricing-offer-icon">
          <TagPriceIcon size={20} aria-hidden="true" />
        </span>
        <div>
          <b>Yearly billing gives you two months free.</b> Pay for ten months
          and the full year is covered — on every plan with a listed price.
          <small>
            Example: Standard is {formatPrice(planPrice("standard", "monthly"))}
            /month, or {formatPrice(planPrice("standard", "yearly"))}/year. The
            trial stays free and Enterprise is quoted around your school
            network.
          </small>
        </div>
      </div>

      <div className="plan-core reveal">
        <div className="plan-core-head">
          <span className="eyebrow">In every plan</span>
          <h3>The same core, from trial to enterprise.</h3>
          <p>
            Attendance, fees, exams and family updates share one school record.
            Pick the size that fits; the workflow underneath stays the same.
          </p>
        </div>
        <ul className="plan-core-list">
          {coreFeatures.map((feature) => (
            <li key={feature}>
              <CheckCircleIcon size={15} strokeWidth={1.9} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="plan-includes reveal">
        {assurances.map((item) => (
          <span key={item}>
            <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </>
  );
}
