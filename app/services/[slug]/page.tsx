import Link from "next/link";
import { notFound } from "next/navigation";
import { enquiry, services } from "../../../src/content/site";
import { serviceDetails } from "../../../src/content/service-details";
import { contact } from "../../../src/content/public-pages";
import { PageSection } from "../../../src/components/page-section";
import { SampleNewsCards } from "../../../src/components/sample-news-cards";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: services.find((service) => service.slug === slug)?.name, description: serviceDetails[slug]?.intro };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const details = serviceDetails[service.slug];

  return (
    <PageSection title={service.name}>
      <p className="text-lg">{details.intro}</p>
      <section className="mt-8">
        <h2 className="mb-2 text-2xl font-semibold text-navy">Who needs it</h2>
        <p>{details.audience}</p>
      </section>
      <section className="mt-8 rounded-2xl bg-tint p-5 sm:p-6">
        <h2 className="mb-3 text-2xl font-semibold text-navy">Documents checklist</h2>
        <ul className="list-disc space-y-2 pl-5">
          {details.documents.map((document) => <li key={document}>{document}</li>)}
        </ul>
        <p className="mt-3 text-sm">{contact.documentNote}</p>
      </section>
      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-semibold text-navy">How the work is done</h2>
        <ol className="list-decimal space-y-2 pl-5">
          {details.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </section>
      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-semibold text-navy">Frequently asked questions</h2>
        <div className="space-y-3">
          {details.faqs.map(([question, answer]) => (
            <details key={question} className="rounded-2xl border border-grey px-4 py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-navy">
                {question}<span aria-hidden="true" className="size-2 shrink-0 rotate-45 border-r border-b" />
              </summary>
              <p className="mt-2">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-semibold text-navy">Latest news</h2>
        <SampleNewsCards categories={[service.newsCategory]} perCategory={3} />
      </section>
      <section className="mt-8 rounded-2xl bg-tint p-5 sm:p-6">
        <h2 className="mb-2 text-2xl font-semibold text-navy">Enquiry</h2>
        <p>Selected service · {service.name}</p>
        <Link href={`${enquiry.href}?service=${service.slug}#enquiry`} className="enquiry-button mt-4">{enquiry.label}</Link>
      </section>
    </PageSection>
  );
}
