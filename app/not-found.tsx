import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="utility-page">
      <div className="wrap utility-card">
        <span className="pill">404</span>
        <h1>This page isn’t here.</h1>
        <p>Let’s get you back to your school’s next chapter.</p>
        <Link className="button" href="/">
          Back to EasySchool
        </Link>
      </div>
    </main>
  );
}
