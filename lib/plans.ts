export const plans = [
  {
    id: "trial",
    name: "Trial",
    monthly: 0,
    students: 50,
    teachers: 10,
    description: "Get to know your school workspace.",
  },
  {
    id: "starter",
    name: "Starter",
    monthly: 1500,
    students: 200,
    teachers: 20,
    description: "For smaller schools getting organised.",
  },
  {
    id: "standard",
    name: "Standard",
    monthly: 3000,
    students: 500,
    teachers: 50,
    description: "More room for a growing school.",
  },
  {
    id: "premium",
    name: "Premium",
    monthly: 7000,
    students: 1500,
    teachers: 150,
    description: "For larger school communities.",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: null,
    students: null,
    teachers: null,
    description: "A plan around your school network, scoped with our team.",
  },
] as const;
export type PlanId = (typeof plans)[number]["id"];
export type Billing = "monthly" | "yearly";

/**
 * Presentation copy for the pricing section. Kept separate from the billing
 * facts above so the registration flow only depends on prices and caps.
 */
export type PlanDetail = {
  range: string;
  offer: "trial" | "yearly" | "custom";
  cta: string;
  included: string[];
};

export const planDetails: Record<PlanId, PlanDetail> = {
  trial: {
    range: "Up to 50 students · 10 teachers",
    offer: "trial",
    cta: "Start 30-day trial",
    included: [
      "Student profiles and guardian links",
      "QR or manual attendance",
      "Fee invoices and receipts",
      "Reports and data exports",
    ],
  },
  starter: {
    range: "Up to 200 students · 20 teachers",
    offer: "yearly",
    cta: "Choose Starter",
    included: [
      "Everything in Trial",
      "Attendance registers and absence view",
      "Fee structures and monthly invoices",
      "Payment verification and receipts",
      "Student ID card builder",
    ],
  },
  standard: {
    range: "Up to 500 students · 50 teachers",
    offer: "yearly",
    cta: "Choose Standard",
    included: [
      "Everything in Starter",
      "Exams, marks and report cards",
      "Timetable builder",
      "Salary and payroll records",
      "Announcements and notifications",
    ],
  },
  premium: {
    range: "Up to 1,500 students · 150 teachers",
    offer: "yearly",
    cta: "Choose Premium",
    included: [
      "Everything in Standard",
      "Parent and teacher workspaces",
      "Leave requests and approvals",
      "Contacts directory",
      "Reports and analytics",
    ],
  },
  enterprise: {
    range: "Custom students · custom staff",
    offer: "custom",
    cta: "Talk to sales",
    included: [
      "No fixed student or staff cap",
      "Every module in the catalogue",
      "Role-based dashboards for six roles",
      "Reports, exports and printable records",
      "Guided setup review",
    ],
  },
};
export function resolvePlan(value: unknown): PlanId {
  return plans.find((p) => p.id === value)?.id ?? "trial";
}
export function planPrice(id: PlanId, billing: Billing) {
  const plan = plans.find((p) => p.id === id)!;
  return plan.monthly === null
    ? null
    : plan.monthly * (billing === "yearly" ? 10 : 1);
}
export function formatPrice(amount: number | null) {
  return amount === null
    ? "Custom"
    : amount === 0
      ? "FREE"
      : `PKR ${amount.toLocaleString("en-PK")}`;
}
