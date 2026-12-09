import { ServiceCards } from "../../src/components/service-cards";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
      <h1 className="mb-6 text-4xl font-semibold text-navy sm:text-5xl">Services</h1>
      <ServiceCards />
    </section>
  );
}
