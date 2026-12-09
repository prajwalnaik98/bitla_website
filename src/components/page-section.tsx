export function PageSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
      <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-navy sm:text-5xl">{title}</h1>
      <div className="mt-6 max-w-3xl leading-relaxed">{children}</div>
    </section>
  );
}
