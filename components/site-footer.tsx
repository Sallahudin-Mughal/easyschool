import Link from "next/link";
import { Brand } from "./site-header";

const cities = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Hyderabad",
  "Sialkot",
  "Gujranwala",
  "Bahawalpur",
  "Sargodha",
  "Sukkur",
  "Abbottabad",
  "Sahiwal",
  "Gujrat",
  "Mardan",
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <Brand />
          <p>
            School administration, attendance, fees and family communication in
            one connected platform.
          </p>
          <span>Made for schools in Pakistan.</span>
        </div>
        <div className="footer-cols">
          <div>
            <b>Product</b>
            <Link href="/#modules">Modules</Link>
            <Link href="/#roles">Roles</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/mobile-app">Mobile app</Link>
          </div>
          <div>
            <b>Company</b>
            <Link href="/contact">Contact</Link>
            <Link href="/login">Sign in</Link>
            <Link href="/register-school">Register a school</Link>
          </div>
          <div className="footer-robot">
            <img
              src="/waving-robo.png"
              alt=""
              aria-hidden="true"
              width={180}
              height={180}
              loading="lazy"
              className="footer-robot-img"
            />
          </div>
        </div>
      </div>
      <div className="wrap footer-cities">
        <b>Schools across Pakistan</b>
        <span>{cities.join(" · ")}</span>
      </div>
      <div className="wrap footer-bottom">
        <small>
          © {new Date().getFullYear()} EasySchool. All rights reserved.
        </small>
      </div>
    </footer>
  );
}
