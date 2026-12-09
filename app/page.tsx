import Link from "next/link";
import { enquiry } from "../src/content/site";
import { home, shortcuts } from "../src/content/public-pages";
import { homeNewsCategories } from "../src/content/sample-news";
import { ServiceCards, ServiceIcon } from "../src/components/service-cards";
import { SampleNewsCards } from "../src/components/sample-news-cards";
import { OfficeContact, OfficeMap } from "../src/components/office-contact";

export default function HomePage() {
  return (
    <>
      <section className="bg-tint">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-2 lg:pt-16 lg:pb-24">
          <div>
            <p className="mb-3 text-sm font-semibold text-navy">{home.eyebrow}</p>
            <h1 className="text-4xl font-semibold leading-tight text-navy sm:text-5xl">
              {home.heading[0]} <span className="block text-teal">{home.heading[1]}</span>
            </h1>
            <p className="mt-4 max-w-md leading-relaxed">{home.introduction}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services" className="inline-flex w-fit rounded-full border border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-tint">Explore Services</Link>
              <Link href={enquiry.href} className="enquiry-button">{enquiry.label}</Link>
            </div>
          </div>
          <div className="relative isolate overflow-hidden rounded-2xl">
            <img src="/images/hero.webp" alt="Laptop and office supplies on a desk" className="aspect-[4/3] w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/5 bg-navy/90 [clip-path:polygon(85%_0,100%_0,100%_100%,0_100%)]" />
            <div aria-hidden="true" className="absolute bottom-0 right-0 h-2/5 w-1/5 bg-teal [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          </div>
        </div>
      </section>
      <nav aria-label="Service shortcuts" className="relative mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-grey bg-white shadow-sm lg:grid-cols-4">
          {shortcuts.map(([slug, name]) => (
            <li key={slug}>
              <Link href={`/services/${slug}`} className="flex h-full flex-wrap items-center gap-2 p-4 text-sm font-semibold text-navy hover:bg-tint sm:p-5">
                <ServiceIcon slug={slug} /> {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="mb-5 text-3xl font-semibold text-navy">Services</h2>
        <ServiceCards />
      </section>
      <section className="bg-tint">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 className="mb-5 text-3xl font-semibold text-navy">How we work</h2>
          <ol className="list-decimal space-y-5 pl-6 marker:font-semibold marker:text-teal md:grid md:grid-cols-3 md:gap-10 md:space-y-0">
            {home.steps.map(([title, description]) => (
              <li key={title} className="pl-1">
                <h3 className="text-xl font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="mb-3 text-3xl font-semibold text-navy">Latest news</h2>
        <SampleNewsCards categories={homeNewsCategories} />
        <Link href="/news" className="mt-5 inline-block text-sm font-semibold text-navy underline underline-offset-4">View news</Link>
      </section>
      <section className="bg-tint">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-semibold text-navy">Contact</h2>
            <OfficeContact />
            <Link href={enquiry.href} className="enquiry-button mt-5">{enquiry.label}</Link>
          </div>
          <OfficeMap />
        </div>
      </section>
    </>
  );
}
