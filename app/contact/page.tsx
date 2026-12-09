import { services } from "../../src/content/site";
import { contact } from "../../src/content/public-pages";
import { PageSection } from "../../src/components/page-section";
import { OfficeContact, OfficeMap } from "../../src/components/office-contact";

export const metadata = { title: "Contact" };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const selectedService = services.find(({ slug }) => slug === service);

  return (
    <PageSection title="Contact">
      <OfficeContact full />
      <div className="mt-6"><OfficeMap /></div>
      <section id="enquiry" className="mt-6 scroll-mt-4 rounded-2xl border border-grey bg-tint p-5 sm:p-6">
        <h2 className="mb-2 text-2xl font-semibold text-navy">Enquiry</h2>
        {selectedService && <p className="mb-2 font-semibold text-navy">Selected service · {selectedService.name}</p>}
        <p>{contact.formPlaceholder}</p>
      </section>
    </PageSection>
  );
}
