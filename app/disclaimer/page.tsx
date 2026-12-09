import { disclaimer } from "../../src/content/public-pages";
import { PageSection } from "../../src/components/page-section";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <PageSection title="Disclaimer">
      <div className="space-y-4">
        {disclaimer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </PageSection>
  );
}
