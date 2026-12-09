import { sampleNews, sampleNewsNote } from "../content/sample-news";

export function SampleNewsCards({ categories, perCategory = 1 }: { categories: readonly string[]; perCategory?: number }) {
  const cards = sampleNews
    .filter(({ category }) => categories.includes(category))
    .flatMap(({ category, topics }) => topics.slice(0, perCategory).map((topic) => ({ category, topic })));

  return (
    <>
      <p className="mb-4 text-sm leading-relaxed">{sampleNewsNote}</p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {cards.map(({ category, topic }) => (
          <li key={topic} className="rounded-2xl border border-grey bg-white p-5">
            <p className="text-xs font-semibold text-teal">Sample · {category}</p>
            <h3 className="mt-2 text-xl font-semibold text-navy">{topic}</h3>
          </li>
        ))}
      </ul>
    </>
  );
}
