"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon, CheckCircleIcon } from "@/components/icons";
import { plans, formatPrice, planPrice, type Billing } from "@/lib/plans";

function priceLabel(amount: number | null) {
  return amount === 0 ? "Free" : formatPrice(amount);
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <>
      <div className="pricing-switch reveal" role="group" aria-label="Billing period">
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
      <div className="pricing-grid" id="pricing-grid">
        {plans.map((plan, index) => {
          const featured = plan.id === "standard";
          const amount = planPrice(plan.id, billing);
          const students =
            plan.students === null
              ? "Custom student cap"
              : `${plan.students.toLocaleString()} students`;
          const teachers =
            plan.teachers === null
              ? "Custom staff cap"
              : `${plan.teachers} teachers`;
          return (
            <article
              key={plan.id}
              className={`plan-card ${featured ? "is-featured" : ""} reveal`}
              style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
            >
              {featured && <span className="plan-badge">Growing schools</span>}
              <div className="plan-head">
                <span className="plan-name">{plan.name}</span>
                <div className="plan-price">
                  <strong>{priceLabel(amount)}</strong>
                  {amount !== null && amount > 0 && (
                    <span>/{billing === "yearly" ? "yr" : "mo"}</span>
                  )}
                </div>
                <small className="plan-caption">
                  {plan.id === "trial"
                    ? "30-day trial — draft"
                    : plan.id === "enterprise"
                      ? "Scope and quotation required"
                      : "Draft pricing — not a confirmed offer"}
                </small>
                <p className="plan-desc">{plan.description}</p>
              </div>
              <div className="plan-body">
                <ul className="plan-list">
                  <li>
                    <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> {students}
                  </li>
                  <li>
                    <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> {teachers}
                  </li>
                  <li>
                    <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Core school modules
                  </li>
                  <li>
                    <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Reports and receipts
                  </li>
                </ul>
                <Link
                  className="button plan-cta"
                  href={
                    plan.id === "enterprise"
                      ? "/contact"
                      : `/register-school?plan=${plan.id}&billing=${billing}`
                  }
                >
                  {plan.id === "enterprise"
                    ? "Talk to sales"
                    : plan.id === "trial"
                      ? "Start free trial"
                      : `Choose ${plan.name}`}
                  <ArrowUpRightIcon size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <div className="plan-includes reveal" style={{ ["--reveal-delay" as string]: "120ms" }}>
        <span>
          <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Role-based dashboards
        </span>
        <span>
          <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Fee invoices and receipts
        </span>
        <span>
          <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Reports and exports
        </span>
        <span>
          <CheckCircleIcon size={14} strokeWidth={1.75} aria-hidden="true" /> Browser access
        </span>
      </div>
    </>
  );
}
