export const firm = {
  name: "Bitla & Associates",
  designation: "Chartered Accountants",
  location: "Hyderabad, Telangana",
  address: "Suite 1, 5th Floor, Ramraj Cotton Building, Shaikpet Main Road, Sri Ram Nagar Colony, Puppalguda, Hyderabad, Telangana 500089",
  phone: "+91 99482 51147",
  phoneHref: "tel:+919948251147",
  email: "[TO CONFIRM]",
  frn: "[TO CONFIRM]",
  established: "[TO CONFIRM]",
  officeHours: "[TO CONFIRM]",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  lastUpdated: "2026-12-08",
  lastUpdatedLabel: "8 December 2026",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const enquiry = { label: "Enquire Now", href: "/contact" };
export const legalLinks = [
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Privacy", href: "/privacy" },
];

export const services = [
  {
    slug: "income-tax", name: "Income Tax", newsCategory: "Income Tax",
    covers: ["ITR filing for individuals, firms and companies", "Tax planning", "TDS returns", "Advance tax", "Replies to income tax notices"],
  },
  {
    slug: "gst", name: "GST", newsCategory: "GST",
    covers: ["GST registration", "Monthly and quarterly returns", "Annual return", "GST notices and refunds"],
  },
  {
    slug: "company-registration", name: "Company and Business Registration", newsCategory: "Company Law",
    covers: ["Private limited company", "LLP", "Partnership", "Proprietorship", "MSME (Udyam)", "Startup recognition", "Annual ROC filings"],
  },
  {
    slug: "audit-assurance", name: "Audit and Assurance", newsCategory: "Profession",
    covers: ["Statutory audit", "Tax audit", "Internal audit", "Certifications"],
  },
  {
    slug: "accounting-payroll", name: "Accounting and Payroll", newsCategory: "Income Tax",
    covers: ["Bookkeeping", "Payroll processing", "Monthly MIS reports"],
  },
  {
    slug: "nri-international", name: "NRI and International", newsCategory: "FEMA and Banking",
    covers: ["NRI tax returns", "Form 15CA/15CB", "FEMA and RBI filings"],
  },
] as const;
