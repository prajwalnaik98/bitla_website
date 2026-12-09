import Link from "next/link";
import { firm, legalLinks, navigation, services } from "../content/site";

export function Footer() {
  return (
    <footer className="border-t border-grey bg-tint">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 py-10 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr]">
          <section>
            <h2 className="text-2xl font-semibold text-navy">{firm.name}</h2>
            <p>{firm.designation}</p>
            <address className="mt-3 max-w-sm space-y-2 not-italic">
              <p>{firm.address}</p>
              <p>Phone <a className="underline underline-offset-4" href={firm.phoneHref}>{firm.phone}</a></p>
              <p>Email {firm.email}</p>
            </address>
          </section>
          <nav aria-label="Quick links">
            <h2 className="mb-3 text-xl font-semibold text-navy">Quick links</h2>
            <ul className="space-y-2">
              {navigation.map(({ href, label }) => <li key={href}><Link className="hover:underline" href={href}>{label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Service links">
            <h2 className="mb-3 text-xl font-semibold text-navy">Services</h2>
            <ul className="space-y-2">
              {services.map(({ slug, name }) => <li key={slug}><Link className="hover:underline" href={`/services/${slug}`}>{name}</Link></li>)}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-grey py-5 text-xs">
          <p>© {firm.lastUpdated.slice(0, 4)} {firm.name}</p>
          <p>Last updated: <time dateTime={firm.lastUpdated}>{firm.lastUpdatedLabel}</time></p>
          <nav aria-label="Legal" className="flex gap-4">
            {legalLinks.map(({ label, href }) => <Link className="underline underline-offset-4" key={href} href={href}>{label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
