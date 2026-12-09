import { privacy } from "../../src/content/public-pages";
import { OfficeContact } from "../../src/components/office-contact";
import { PageSection } from "../../src/components/page-section";

export const metadata = { title: "Privacy" };

const sections = [
  ["Data collected", privacy.collection],
  ["Purpose", privacy.purpose],
  ["Retention", privacy.retention],
  ["Access, correction and deletion requests", privacy.rights],
  ["Google Maps", privacy.maps],
];

export default function PrivacyPage() {
  return (
    <PageSection title="Privacy">
      <p>{privacy.introduction}</p>
      {sections.map(([title, text]) => (
        <section key={title} className="mt-6">
          <h2 className="mb-2 text-2xl font-semibold text-navy">{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <section className="mt-6">
        <h2 className="mb-2 text-2xl font-semibold text-navy">Contact for privacy requests</h2>
        <OfficeContact />
      </section>
    </PageSection>
  );
}
