"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { enquiry, firm, navigation, services } from "../content/site";

function Navigation() {
  return (
    <>
      <ul className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
        {navigation.map(({ label, href }) => (
          <li key={href}>
            {href === "/services" ? (
              <details className="relative">
                <summary className="flex cursor-pointer list-none items-center gap-2 hover:text-teal">
                  {label}
                  <span aria-hidden="true" className="size-2 -translate-y-0.5 rotate-45 border-r border-b" />
                </summary>
                <ul className="mt-3 space-y-1 border-l border-grey pl-3 lg:absolute lg:z-20 lg:w-72 lg:rounded-2xl lg:border lg:bg-white lg:p-3 lg:shadow-lg">
                  <li><Link className="block rounded-lg p-2 hover:bg-tint" href={href}>All services</Link></li>
                  {services.map(({ slug, name }) => (
                    <li key={slug}><Link className="block rounded-lg p-2 hover:bg-tint" href={`/services/${slug}`}>{name}</Link></li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link className="hover:text-teal" href={href}>{label}</Link>
            )}
          </li>
        ))}
      </ul>
      <Link href={enquiry.href} className="enquiry-button mt-5 lg:mt-0">{enquiry.label}</Link>
    </>
  );
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="relative z-10 border-b border-grey bg-white">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 lg:min-h-20">
        <Link href="/">
          <img src="/brand/logo.png" alt={`${firm.name}, ${firm.designation}`} className="h-10 w-auto lg:h-12" />
        </Link>
        <nav key={`desktop-${pathname}`} aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium lg:flex">
          <Navigation />
        </nav>
        <details key={pathname} className="lg:hidden">
          <summary aria-label="Menu" className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-grey text-navy">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </summary>
          <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-b border-grey bg-white px-5 py-5 shadow-md">
            <Navigation />
          </nav>
        </details>
      </div>
    </header>
  );
}
