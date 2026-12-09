import { firm } from "../../src/content/site";
import { aboutIntroduction, team } from "../../src/content/public-pages";
import { PageSection } from "../../src/components/page-section";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageSection title="About the firm">
      <p>{aboutIntroduction}</p>
      <dl className="mt-5 space-y-2">
        <div><dt className="inline font-semibold text-navy">Firm Registration Number </dt><dd className="inline">{firm.frn}</dd></div>
        <div><dt className="inline font-semibold text-navy">Year established </dt><dd className="inline">{firm.established}</dd></div>
      </dl>
      <section className="mt-8">
        <h2 className="mb-4 text-2xl font-semibold text-navy">Partners</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {team.map(({ name, initials, qualifications }, index) => (
            <li key={index} className="flex flex-wrap items-center gap-4 rounded-2xl border border-grey p-4">
              <div aria-hidden="true" className="grid aspect-[3/4] w-22 shrink-0 place-items-center rounded-lg bg-grey px-2 text-center text-xs font-semibold text-charcoal">{initials}</div>
              <div>
                <h3 className="text-xl font-semibold text-navy">{name}</h3>
                <p className="mt-1 text-sm">Qualifications {qualifications}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </PageSection>
  );
}
