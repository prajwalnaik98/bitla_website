import { firm } from "./site";

export const home = {
  eyebrow: "Chartered Accountants in Hyderabad",
  heading: ["Income Tax, GST,", "Audit and Company Registration"],
  introduction: "We provide accounting, tax, audit and registration services to individuals and businesses.",
  steps: [
    ["Tell us what you need", "Describe the work you need and share any relevant deadline."],
    ["We review and plan", "We review the scope and identify the documents and steps involved."],
    ["We file and keep you updated", "We prepare and share the work for review, assist with filing where applicable and provide updates."],
  ],
};

export const aboutIntroduction = `${firm.name} is a firm of chartered accountants based in Hyderabad. The firm provides income tax, GST, business registration, audit, accounting, payroll and international tax and filing services.`;

export const shortcuts = [
  ["income-tax", "Income Tax"],
  ["gst", "GST"],
  ["company-registration", "Company Registration"],
  ["audit-assurance", "Audit"],
] as const;

export const team = [
  { name: "[TO CONFIRM]", initials: "[TO CONFIRM]", qualifications: "[TO CONFIRM]" },
];

export const contact = {
  formPlaceholder: "The online enquiry form will be available here. You can contact the office by phone.",
  documentNote: "Please keep tax records and identity documents for the agreed document-sharing process.",
};

export const disclaimer = [
  "This website provides general information about Bitla & Associates and its professional services. The information is not professional advice and should not be relied on for decisions about a specific matter.",
  "The website does not solicit clients or professional work. Viewing this website or sending an enquiry does not establish a professional engagement.",
  "For a particular matter, seek advice based on the facts and the applicable requirements.",
];

export const privacy = {
  introduction: "This notice describes how Bitla & Associates will handle personal data submitted through the planned website enquiry form, with reference to India's Digital Personal Data Protection Act, 2023.",
  collection: "The enquiry form will ask for your name, contact details, the service you are enquiring about, any message you choose to provide, and your consent. Please leave identity numbers, tax records and bank details out of the enquiry.",
  purpose: "We will use these details to review your enquiry, respond to you and follow up about the work requested.",
  retention: "We will keep enquiry details only while needed to respond and follow up, or for as long as applicable law requires. The standard retention period for closed enquiries is [TO CONFIRM].",
  rights: "To request access, correction or deletion of enquiry data, withdraw your consent, or raise a privacy concern, call the office or write to the postal address below. Describe the enquiry so we can locate the record. We may need to verify your identity. We may retain information where the law requires it.",
  maps: "The contact map is provided by Google Maps. Loading the map connects your browser to Google.",
};
