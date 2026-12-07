"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "@/components/icons";

const links = [
  { label: "Product", href: "/#product" },
  { label: "Modules", href: "/#modules" },
  { label: "Roles", href: "/#roles" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Mobile app", href: "/mobile-app" },
];

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="EasySchool home">
      <span className="logo">
        <Image
          src="/brand/easy-school-mark.png"
          alt=""
          width={582}
          height={445}
          sizes="30px"
        />
      </span>
      <Image
        className="brand-wordmark"
        src="/brand/easy-school-wordmark.png"
        alt=""
        width={1160}
        height={197}
        sizes="110px"
      />
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth > 980) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  function changeTheme() {
    const value = !dark;
    setDark(value);
    document.documentElement.classList.toggle("dark", value);
  }

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Brand />
        <button
          ref={toggle}
          type="button"
          className="menu"
          aria-controls="navlinks"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon size={20} strokeWidth={1.75} aria-hidden="true" /> : <MenuIcon size={20} strokeWidth={1.75} aria-hidden="true" />}
        </button>
        <nav
          aria-label="Main navigation"
          id="navlinks"
          className={open ? "open" : ""}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <div className="nav-links">
            {links.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="nav-tools">
            <button
              className="theme-toggle"
              onClick={changeTheme}
              aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
            >
              {dark ? <SunIcon size={17} strokeWidth={1.75} /> : <MoonIcon size={17} strokeWidth={1.75} />}
            </button>
            <Link href="/login" className="nav-signin">
              Sign in
            </Link>
            <Link
              className="button compact nav-cta"
              href="/register-school?plan=trial"
            >
              Start free trial <ArrowUpRightIcon size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
