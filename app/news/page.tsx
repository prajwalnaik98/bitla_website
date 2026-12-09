import { sampleNews } from "../../src/content/sample-news";
import { SampleNewsCards } from "../../src/components/sample-news-cards";
import { PageSection } from "../../src/components/page-section";

export const metadata = { title: "News" };

export default function NewsPage() {
  return (
    <PageSection title="News">
      <SampleNewsCards categories={sampleNews.map(({ category }) => category)} />
    </PageSection>
  );
}
