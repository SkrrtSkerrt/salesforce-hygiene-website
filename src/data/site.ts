export const siteName = "SF Hygiene";
export const offerName = "Salesforce Org Hygiene assessment";
export const homePath = `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}`;
export const primaryCTA = "Open a Non-Data Fit-Check Issue";
export const secondaryCTA = "View the Embedded Fictional Sample";
export const pilotIssueUrl =
  "https://github.com/SkrrtSkerrt/salesforce-hygiene-website/issues/new?template=pilot-fit-check.yml";
export const canonicalOffer =
  "Three free, fixed-scope, read-only pilot assessments. Participants opt in through a public non-data fit-check issue and provide structured feedback. No cold outreach or hidden sales pressure. This website never accepts Salesforce or customer evidence; any later authorized technical material uses a separate governed channel.";

export const navigation = [
  { label: "Overview", href: `${homePath}#overview` },
  { label: "Offer", href: `${homePath}#offer` },
  { label: "Sample report", href: `${homePath}#sample-report` },
  { label: "Coverage", href: `${homePath}#coverage` },
  { label: "How it works", href: `${homePath}#how-it-works` },
  { label: "Privacy", href: `${homePath}#privacy` },
  { label: "Legal", href: `${homePath}#legal` },
  { label: "FAQ", href: `${homePath}#faq` },
  { label: "Application preview", href: `${homePath}#apply` },
];

export const problemScenarios = [
  "Inherited orgs with unclear automation ownership.",
  "Cleanup or migration preparation.",
  "Undocumented custom fields and validation logic.",
  "Technical debt that is hard to explain to non-specialists.",
  "A bounded first pass before deeper consulting.",
];

export const deliverables = [
  "One fixed-scope sandbox assessment.",
  "One offline HTML report delivered through a separate governed channel.",
  "Evidence-linked findings.",
  "Visible coverage and Not Assessed areas.",
  "One findings walkthrough.",
  "One structured feedback conversation.",
];

export const coverageCategories = [
  "Flow",
  "ValidationRule",
  "CustomField",
  "ApexClass",
  "ApexTrigger",
];

export const howItWorks = [
  "Review the non-sensitive application shape without submitting anything through this informational release.",
  "Open a public non-data fit-check issue only if you can keep the request generic and free of Salesforce/customer evidence.",
  "After a separately authorized response, opt-in applicants may attend a short non-data qualification conversation.",
  "If accepted, complete customer-specific pilot planning outside this website.",
  "Approve a later exact collection gate before any Salesforce or sandbox activity.",
  "Use a dedicated named assessment user, approved command allowlist, access owner, and expiry under the governed operator-controlled workflow.",
  "Complete analyst disposition and independent report review before secure delivery to verified recipients.",
  "Revoke access, close evidence handling, and provide structured feedback.",
];

export const privacyBoundary = [
  "This website does not connect to Salesforce.",
  "No live application endpoint is enabled; the inert application preview cannot submit, store, transmit, or process information.",
  "The public GitHub issue template is only a non-data fit-check path and must stay generic.",
  "No Salesforce credentials, org identifiers, metadata, screenshots, reports, files, or customer evidence are accepted through this website.",
  "Do not include restricted Salesforce material, customer material, confidential business information, credentials, tokens, secrets, org identifiers, screenshots, reports, metadata, source snippets, raw logs, or files in a public issue.",
  "Deletion or correction requests for public fit-check material can be made by closing, deleting, editing, or redacting the public GitHub issue content under the requester's GitHub account controls.",
  "Technical-pilot retention and deletion terms require a later written gate before any customer-specific technical material is requested or accepted.",
  "Any later authorized technical material uses a separate governed channel.",
  "The website remains separate from the private scanner; any later pilot execution requires independent evidence that the approved workflow is read-only.",
  "The assessment is not a security audit or compliance certification.",
  "Each technical pilot requires separate customer-specific planning and authorization.",
  "No analytics, scripts, iframes, form submission, hosted dashboard, database, webhook, third-party runtime collection, or customer evidence collection is enabled.",
];

export const legalBoundaries = [
  "Independent informational project; not affiliated with, sponsored by, or endorsed by Salesforce or Salesforce, Inc.",
  "Salesforce is a trademark of Salesforce, Inc.; this site uses the mark only to identify the ecosystem where the planned assessment would operate.",
  "No legal, security, compliance, financial, or professional advice is provided through this website.",
  "No production support, managed service, hosted product, service-level commitment, or remediation outcome is promised through this website.",
  "All scanner capability descriptions are bounded by the stated selected-check scope; unsupported or unproven areas remain planned, sample, manual-review, or Not Assessed.",
  "All rights reserved unless a separate written license is provided.",
];

export const faqs = [
  {
    question: "Does this website connect to Salesforce?",
    answer:
      "No. The public website does not connect to Salesforce and never accepts Salesforce credentials, metadata, screenshots, reports, files, or customer evidence.",
  },
  {
    question: "Will the assessment change my org?",
    answer:
      "No technical activity is authorized through this website. The planned pilot model is read-only. Any later pilot requires independent control evidence plus separate planning, authorization, constrained access, review, revocation, and closeout.",
  },
  {
    question: "Is this a security audit?",
    answer:
      "No. It is a fixed-scope org hygiene assessment with explicit limits and a fictional public sample. It is not a security audit or compliance certification.",
  },
  {
    question: "Why is the pilot free?",
    answer:
      "The first cohort is an opt-in validation effort intended to gather structured feedback before anything broader is offered. Use the public non-data fit-check issue only if you can keep the request generic and free of Salesforce/customer evidence.",
  },
  {
    question: "What metadata is assessed?",
    answer:
      "The planned fixed scope covers selected checks for Flow, ValidationRule, CustomField, ApexClass, and ApexTrigger. It does not promise complete Salesforce coverage.",
  },
  {
    question: "Can I use a production org?",
    answer:
      "No production support is promised through this website. Any later technical environment and access decision is gated separately.",
  },
  {
    question: "Where does the report go?",
    answer:
      "The public website only shows an embedded fictional visual mockup. Real pilot reports would be delivered later through a separate governed channel.",
  },
  {
    question: "What may I share through this website?",
    answer:
      "Only the approved non-sensitive intake fields after a public form is separately authorized. Never submit credentials, org identifiers, files, screenshots, reports, metadata, customer names, or customer evidence.",
  },
  {
    question: "What happens after an application?",
    answer:
      "A non-data qualification conversation may happen only after public intake and follow-up are separately authorized. Technical planning and access remain separate later gates.",
  },
];

export const sampleSummaryCards = [
  { label: "Example findings", value: "2" },
  { label: "Manual review records", value: "1" },
  { label: "Not Assessed examples", value: "1" },
  { label: "Real org data", value: "0" },
];

export const sampleFindings = [
  {
    title: "Legacy flow conflict",
    type: "Flow",
    why: "Two fictional flows are presented as competing for the same update path.",
    evidence: "Fictional visual-mockup fixture only; not scanner output.",
    nextStep:
      "Review ownership and decide whether the older branch should be retired.",
    label: "High attention",
  },
  {
    title: "Validation rule drift",
    type: "ValidationRule",
    why: "A fictional rule still protects data quality, but its message no longer matches the fictional process.",
    evidence: "Fictional visual-mockup fixture only; not scanner output.",
    nextStep: "Refresh the description and confirm current ownership.",
    label: "Medium attention",
  },
];

export const sampleReviewItem = {
  title: "Manual review: ownership ambiguity",
  type: "Coverage record",
  why: "The fictional example illustrates a signal that requires human review and is not counted as a finding.",
  nextStep: "Confirm the owner before drawing a conclusion.",
};

export const sampleNotAssessedItem = {
  title: "Not Assessed: approval chain",
  why: "The fictional example deliberately excludes approval-process semantics and is not counted as a finding.",
};

export const sampleLimitations = [
  "Hand-authored fictional visual mockup; not generated by the private assessment engine.",
  "No customer, production, sandbox, or Developer Org data is included.",
  "Manual-review and Not Assessed examples are excluded from finding counts.",
  "The preview does not prove scanner behavior or complete Salesforce coverage.",
  "The sample is not a security audit, certification, or customer result.",
];

type InputField = {
  id: string;
  kind: "input";
  type: "text" | "email";
  label: string;
  hint: string;
  required: boolean;
  autocomplete: string;
  maxlength: number;
};

type SelectField = {
  id: string;
  kind: "select";
  label: string;
  hint: string;
  required: boolean;
  options: readonly string[];
};

export type ApplicationField = InputField | SelectField;

export const applicationFields: readonly ApplicationField[] = [
  {
    id: "full-name",
    kind: "input",
    type: "text",
    label: "Full name",
    hint: "Applicant identity only. Do not enter a customer or end-user name.",
    required: true,
    autocomplete: "name",
    maxlength: 100,
  },
  {
    id: "business-email",
    kind: "input",
    type: "email",
    label: "Business email or approved contact address",
    hint: "Used only for an opt-in response after public intake is separately authorized.",
    required: true,
    autocomplete: "email",
    maxlength: 254,
  },
  {
    id: "organization-name",
    kind: "input",
    type: "text",
    label: "Applicant company or organization name",
    hint: "Optional. Do not enter a customer name, Salesforce org name, domain, or identifier.",
    required: false,
    autocomplete: "organization",
    maxlength: 120,
  },
  {
    id: "role-title",
    kind: "input",
    type: "text",
    label: "Role or title",
    hint: "Applicant role only; no project, customer, or org details.",
    required: true,
    autocomplete: "organization-title",
    maxlength: 100,
  },
  {
    id: "organization-size",
    kind: "select",
    label: "Organization-size range",
    hint: "Controlled range only.",
    required: true,
    options: ["1–49", "50–249", "250–999", "1,000+", "Prefer not to say"],
  },
  {
    id: "salesforce-team-size",
    kind: "select",
    label: "Salesforce team-size range",
    hint: "Controlled range only.",
    required: true,
    options: ["1", "2–5", "6–15", "16+", "Unsure"],
  },
  {
    id: "org-age",
    kind: "select",
    label: "Approximate Salesforce org-age range",
    hint: "Do not enter an org name or identifier.",
    required: true,
    options: [
      "Under 2 years",
      "2–5 years",
      "6–10 years",
      "Over 10 years",
      "Unsure",
    ],
  },
  {
    id: "hygiene-concern",
    kind: "select",
    label: "Primary hygiene concern",
    hint: "No free-text details are accepted.",
    required: true,
    options: [
      "Cleanup",
      "Migration preparation",
      "Ownership handoff",
      "Documentation gaps",
      "General bounded review",
    ],
  },
  {
    id: "sandbox-availability",
    kind: "select",
    label: "Sandbox availability",
    hint: "This does not authorize access.",
    required: true,
    options: ["Yes", "No", "Unsure"],
  },
  {
    id: "approval-authority",
    kind: "select",
    label: "Authority to approve a pilot",
    hint: "Qualification only; this does not authorize technical work.",
    required: true,
    options: ["Yes", "No", "Need a sponsor"],
  },
  {
    id: "conversation-willingness",
    kind: "select",
    label: "Onboarding and feedback availability",
    hint: "Participation requires structured feedback.",
    required: true,
    options: ["Available for both", "Feedback only", "Not currently available"],
  },
  {
    id: "operator-type",
    kind: "select",
    label: "Operator type",
    hint: "Optional qualification category.",
    required: false,
    options: [
      "Internal operator",
      "Consultant",
      "Other controlled category",
      "Prefer not to say",
    ],
  },
  {
    id: "timeframe",
    kind: "select",
    label: "Cleanup, migration, or handoff timeframe",
    hint: "Optional controlled range.",
    required: false,
    options: [
      "Under 30 days",
      "1–3 months",
      "3–6 months",
      "Later or exploratory",
      "Prefer not to say",
    ],
  },
];
