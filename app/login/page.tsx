import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LogIn } from "lucide-react";
export const metadata: Metadata = {
  title: "School sign-in",
  robots: { index: false, follow: false },
};
export default function Login() {
  let loginUrl = "";
  try {
    const candidate = new URL(process.env.ERP_LOGIN_URL ?? "");
    if (
      candidate.protocol === "https:" ||
      (candidate.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(candidate.hostname))
    )
      loginUrl = candidate.toString();
  } catch {}
  return (
    <main id="main" className="utility-page">
      <div className="wrap">
        <section className="utility-card">
          <span className="pill">Welcome back</span>
          <h1>Your school workspace.</h1>
          <p>
            Staff and parents sign in through their school’s ERP. Use the
            account provided by your school office.
          </p>
          {loginUrl ? (
            <a className="button" href={loginUrl}>
              <LogIn size={17} /> Continue to school sign-in
            </a>
          ) : (
            <div className="utility-note">
              The ERP sign-in address has not been connected to this local
              website yet. Your existing school accounts remain in the ERP.
            </div>
          )}
          <Link className="back-link" href="/">
            <ArrowLeft size={15} /> Back to EasySchool
          </Link>
        </section>
      </div>
    </main>
  );
}
