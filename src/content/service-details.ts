type ServiceDetails = {
  intro: string;
  audience: string;
  documents: string[];
  steps: string[];
  faqs: [string, string][];
};

export const serviceDetails: Record<string, ServiceDetails> = {
  "income-tax": {
    intro: "We assist individuals, firms and companies with income tax returns and tax planning. We also prepare TDS returns, review advance tax and assist with replies to income tax notices.",
    audience: "Salaried individuals, professionals, business owners, firms, companies and taxpayers who have received an income tax notice.",
    documents: ["PAN and taxpayer details", "Form 16 or Form 16A, if available", "Annual Information Statement (AIS) and Form 26AS", "Bank interest statements, investment records and evidence of deductions, where relevant", "Financial statements, earlier returns or a copy of the notice, where relevant"],
    steps: ["Identify the tax year, income sources and work required.", "Review records and reconcile reported income and tax credits.", "Prepare the return, computation or reply and share it for review.", "Assist with submission and share the acknowledgement, where applicable."],
    faqs: [
      ["Can you help if I have salary and freelance income?", "Yes. We review records for each income source before preparing the return."],
      ["Can I enquire about a notice I received?", "Yes. Keep the full notice and its response deadline available for review."],
      ["Do you assist with advance tax?", "Yes. We review available income estimates and tax payments to prepare a computation."],
      ["What if a tax credit differs from my records?", "We compare the entries with the available certificates and statements and identify differences that need clarification."],
    ],
  },
  gst: {
    intro: "We assist with GST registration and preparation of monthly, quarterly and annual returns where applicable. We also review records for GST notices and refund applications.",
    audience: "Businesses reviewing registration, registered taxpayers preparing returns, and businesses dealing with GST notices or refunds.",
    documents: ["PAN and business constitution documents", "Proof of business address and authorised signatory details", "Sales and purchase registers, invoices and credit notes", "Prior GST returns and reconciliation records", "Notice, refund records or supporting evidence, as applicable"],
    steps: ["Identify the registration, return period or application involved.", "Review business records and reconcile relevant figures.", "Prepare the registration, return, reply or refund application for review.", "Assist with filing and share the reference number, where available."],
    faqs: [
      ["Can you assist with a first GST registration?", "Yes. We review the business details and identify documents needed for the application."],
      ["Can you review a return already filed?", "Yes. We can compare the filed figures with the records and review discrepancies."],
      ["What should I provide for a GST notice?", "Have the full notice, its response deadline and the relevant returns or invoices available."],
      ["Do you handle refund applications?", "Yes. We review the reason for the refund and the supporting records before preparing the application."],
    ],
  },
  "company-registration": {
    intro: "We assist with setting up private limited companies, LLPs, partnerships and proprietorships. We also assist with Udyam registration, startup recognition and annual Registrar of Companies filings where applicable.",
    audience: "Founders setting up a business and existing companies or LLPs preparing registration updates or annual filings.",
    documents: ["Proposed names and description of business activities", "Identity and address records for founders or partners", "Proof of the business address and owner consent, where needed", "Proposed ownership or contribution details", "Existing incorporation documents and annual records, if applicable"],
    steps: ["Review the proposed structure and business activities.", "Identify documents and approvals relevant to the chosen structure.", "Prepare the application or filing for review and signature.", "Assist with submission and share filing references and next steps."],
    faqs: [
      ["Can we discuss which business structure fits our plans?", "Yes. We can review ownership, management and ongoing filing considerations with you."],
      ["Can you assist with Udyam registration?", "Yes. We review the business information needed for the application."],
      ["Do you assist with annual ROC filings?", "Yes. We review entity records, approvals and financial statements for the relevant filings."],
      ["Can you help with startup recognition?", "Yes. We review the entity details and documents needed for the application."],
    ],
  },
  "audit-assurance": {
    intro: "We carry out statutory, tax and internal audits where the engagement is applicable. We also review records for certifications within the agreed scope.",
    audience: "Organisations with a statutory or tax audit requirement, organisations reviewing internal controls, and applicants who need a specified certificate.",
    documents: ["Trial balance, ledgers and financial statements", "Bank statements and reconciliations", "Invoices, agreements and schedules relevant to the engagement", "Previous audit reports, where available", "Relevant policies, process records or the prescribed certificate format"],
    steps: ["Confirm the purpose, period and scope of the engagement.", "Request records and plan the review procedures.", "Examine evidence and discuss observations with management.", "Issue the applicable report or certificate after the review is complete."],
    faqs: [
      ["How does an internal audit differ from a statutory audit?", "An internal audit can review selected controls and processes. A statutory audit follows the requirements of the applicable law."],
      ["What should I provide for a certification enquiry?", "Share the purpose, any prescribed format and the records supporting the information to be certified."],
      ["What happens if supporting records are missing?", "We identify the gaps and discuss available evidence and any effect on the engagement."],
      ["Can you review a specific business process?", "Yes. We can discuss the process, period and reporting needs before agreeing the scope."],
    ],
  },
  "accounting-payroll": {
    intro: "We assist businesses with bookkeeping and payroll processing. We also prepare monthly management information system (MIS) reports from available records.",
    audience: "Businesses that need ongoing transaction records, payroll calculations or periodic management reports.",
    documents: ["Opening balances and existing chart of accounts", "Sales and purchase invoices and expense records", "Bank statements and reconciliations", "Employee, attendance and salary records shared through an agreed channel", "Previous payroll summaries and reporting formats, where available"],
    steps: ["Agree the accounting period, reporting format and record-sharing process.", "Record transactions and reconcile balances from supporting documents.", "Prepare payroll calculations or MIS reports for review.", "Share the agreed outputs and discuss outstanding items."],
    faqs: [
      ["Can you continue from existing books?", "Yes. We review opening balances and records before recording new transactions."],
      ["What records are needed each month?", "The list depends on the work agreed and may include invoices, bank activity, expenses and payroll inputs."],
      ["Can payroll be handled independently of bookkeeping?", "Yes. The payroll scope and required inputs can be agreed separately."],
      ["What can a monthly MIS report include?", "It can include income, expenses, cash movements and outstanding balances, depending on available records and the format agreed."],
    ],
  },
  "nri-international": {
    intro: "We assist with Indian income tax returns for non-resident Indians and with Form 15CA and Form 15CB where applicable. We also assist with filings under FEMA and filings prescribed by the Reserve Bank of India.",
    audience: "Non-residents with Indian income and individuals or businesses handling cross-border remittances, investments or reporting.",
    documents: ["PAN, residency details and travel dates, where relevant", "Indian income records and statements for relevant accounts", "Remittance details, beneficiary information and invoices or agreements", "Tax residency certificate or other supporting records, where applicable", "Investment or remittance approvals and earlier filings, where relevant"],
    steps: ["Identify the transaction or filing and relevant period.", "Review residency information, transaction terms and supporting documents.", "Prepare the applicable return, form or filing for review.", "Assist with submission and share the relevant records or acknowledgement."],
    faqs: [
      ["Can you help with an Indian return if I live abroad?", "Yes. We review your residency and income records to identify the work needed for the Indian return."],
      ["Are Forms 15CA and 15CB needed for every remittance?", "The requirements depend on the transaction and applicable rules. We review the remittance details before identifying the relevant forms."],
      ["What should I bring for a remittance enquiry?", "Have the purpose, amount, beneficiary details and supporting invoice or agreement available."],
      ["Can you assist with reporting a cross-border investment?", "Yes. We review the investment documents and the reporting requirements that may apply."],
    ],
  },
};
