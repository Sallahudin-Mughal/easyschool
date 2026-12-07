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
    description: "A plan around your school network.",
  },
] as const;
export type PlanId = (typeof plans)[number]["id"];
export type Billing = "monthly" | "yearly";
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
