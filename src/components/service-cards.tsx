import Link from "next/link";
import { BookOpen, Building2, Calculator, ClipboardCheck, Globe2, ReceiptText } from "lucide-react";
import { services } from "../content/site";

const serviceIcons = {
  "income-tax": Calculator,
  gst: ReceiptText,
  "company-registration": Building2,
  "audit-assurance": ClipboardCheck,
  "accounting-payroll": BookOpen,
  "nri-international": Globe2,
};

export function ServiceIcon({ slug }: { slug: keyof typeof serviceIcons }) {
  const Icon = serviceIcons[slug];
  return <Icon aria-hidden="true" className="size-6 shrink-0 text-teal" />;
}

export function ServiceCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ name, slug, covers }) => (
        <li key={slug}>
          <Link className="block h-full rounded-2xl border border-grey bg-white p-5 shadow-sm hover:border-teal hover:bg-tint sm:p-6" href={`/services/${slug}`}>
            <ServiceIcon slug={slug} />
            <h3 className="mt-4 text-2xl font-semibold text-navy">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{covers.join(" · ")}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
