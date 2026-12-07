import type { Metadata } from "next";
import { RegistrationForm } from "@/components/registration-form";
import { resolvePlan } from "@/lib/plans";
export const metadata: Metadata = {
  title: "Register your school",
  robots: { index: false, follow: false },
};
export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  return (
    <main id="main" className="registration-page">
      <div className="wrap registration-wrap">
        <div className="heading">
          <h1>Register Your School</h1>
          <p>Choose your plan and bring your school community together.</p>
        </div>
        <RegistrationForm
          key={`${resolvePlan(query.plan)}-${query.billing === "yearly" ? "yearly" : "monthly"}`}
          initialPlan={resolvePlan(query.plan)}
          initialBilling={query.billing === "yearly" ? "yearly" : "monthly"}
        />
      </div>
    </main>
  );
}
