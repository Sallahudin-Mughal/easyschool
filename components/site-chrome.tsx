"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand, SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/register-school") {
    return (
      <>
        <header className="registration-header">
          <div className="registration-nav">
            <Brand />
            <p>
              Already have an account? <Link href="/login">Sign in</Link>
            </p>
          </div>
        </header>
        {children}
      </>
    );
  }
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
