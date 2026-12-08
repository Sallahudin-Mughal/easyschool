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

type NavLink = { label: string; href: string; section?: string };

const links: NavLink[] = [
  { label: "Product", href: "/#product", section: "product" },
  { label: "Modules", href: "/#modules", section: "modules" },
  { label: "Roles", href: "/#roles", section: "roles" },
  { label: "Pricing", href: "/#pricing", section: "pricing" },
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
  const [activeSection, setActiveSection] = useState<string | null>(null);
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

  // Highlight the section the visitor is looking at, so the current tab is clear.
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const ids = links
      .map((link) => link.section)
      .filter((id): id is string => Boolean(id));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const offset = 100; // sticky header height + a little breathing room
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) current = section.id;
      }
      // The last section can sit above the offset once the page bottom is reached.
      const last = sections[sections.length - 1];
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom && last.getBoundingClientRect().top < window.innerHeight) {
        current = last.id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  function isActive(link: NavLink) {
    if (link.section) {
      return pathname === "/" && activeSection === link.section;
    }
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  }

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
            {links.map((link) => {
              const active = isActive(link);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={active ? "is-active" : undefined}
                  aria-current={
                    active ? (link.section ? "location" : "page") : undefined
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="nav-tools">
            <button
              className="theme-toggle"
              onClick={changeTheme}
              aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
            >
              {dark ? <SunIcon size={17} strokeWidth={1.75} /> : <MoonIcon size={17} strokeWidth={1.75} />}
            </button>
            <Link
              href="/login"
              className={pathname === "/login" ? "nav-signin is-active" : "nav-signin"}
              aria-current={pathname === "/login" ? "page" : undefined}
            >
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
