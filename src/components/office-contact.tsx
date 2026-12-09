import { firm } from "../content/site";

export function OfficeContact({ full = false }: { full?: boolean }) {
  return (
    <address className="space-y-3 leading-relaxed not-italic">
      <p>{firm.address}</p>
      <p>Phone <a className="text-navy underline underline-offset-4" href={firm.phoneHref}>{firm.phone}</a></p>
      {full && <p>Email {firm.email}</p>}
      {full && <p>Office hours {firm.officeHours}</p>}
    </address>
  );
}

export function OfficeMap() {
  return (
    <iframe
      title={`Map of the ${firm.name} office`}
      className="min-h-56 w-full rounded-2xl border border-grey bg-white lg:h-full"
      loading="lazy"
      referrerPolicy="no-referrer"
      src={`https://maps.google.com/maps?q=${encodeURIComponent(firm.address)}&output=embed`}
    />
  );
}
