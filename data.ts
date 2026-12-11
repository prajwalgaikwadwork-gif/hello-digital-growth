export const AUDIENCES = [
  { id: "store", label: "Online store", phrase: "an online store", flow: ["Meta and Google ads", "Product page", "Order", "Follow-up message", "Weekly report"] },
  { id: "education", label: "Education business", phrase: "an education business", flow: ["Meta lead ad", "Enquiry form", "Counsellor alert", "Follow-up call", "Enquiry report"] },
  { id: "industrial", label: "Industrial or B2B", phrase: "an industrial or B2B company", flow: ["Search and Meta ads", "Enquiry page", "Sales team alert", "Quote follow-up", "Pipeline report"] },
  { id: "startup", label: "Startup", phrase: "a startup", flow: ["Test ads", "Landing page", "Sign-up", "Welcome message", "Learning report"] },
  { id: "local", label: "Local business", phrase: "a local business", flow: ["Local ads", "Enquiry form", "Phone alert", "Quote", "Monthly report"] },
] as const;
export type AudienceId = (typeof AUDIENCES)[number]["id"];

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
];

export const SERVICES = [
  { title: "Meta Ads", line: "Lead generation and sales campaigns on Facebook and Instagram.", setup: ["Audience and offer tests", "Ad creative briefs", "Lead forms or landing pages"] },
  { title: "Google Ads", line: "Search campaigns that reach people already looking for what you sell.", setup: ["Keyword and intent mapping", "Ad copy and extensions", "Search-term reviews"] },
  { title: "Marketing automation", line: "n8n workflows that handle the repetitive work after a lead arrives.", setup: ["Lead alerts and logging", "Follow-up reminders", "Scheduled reports"] },
  { title: "Analytics and tracking", line: "Measurement set up before launch, so every report starts from clean data.", setup: ["GA4 and conversion events", "UTM naming", "Reporting dashboards"] },
  { title: "E-commerce marketing", line: "Product-led campaigns for stores that need orders, not only traffic.", setup: ["Catalogue-based ads", "Product page checks", "Remarketing"] },
  { title: "B2B marketing", line: "Enquiry capture and follow-up for industrial and business buyers with longer decisions.", setup: ["Technical product messaging", "Sales-team lead hand-off", "CRM-friendly tracking"] },
];

export const CAPS = [
  { t: "Campaign structure", d: "Accounts organised so each campaign tests one idea. Results stay readable.", tools: "Meta Ads Manager, Google Ads" },
  { t: "Creative testing", d: "Clear briefs, a few distinct angles per offer, and a simple log of what each test taught us.", tools: "Static ads, short video, ad copy" },
  { t: "Tracking and attribution", d: "Pixels, conversion events and UTM names agreed before launch, so each lead traces back to its source.", tools: "Meta Pixel, GA4, UTM naming" },
  { t: "Lead handling", d: "Forms and landing pages connected to a sheet or CRM, with alerts so enquiries get answered quickly.", tools: "Google Sheets, CRM hand-off" },
  { t: "Automation", d: "n8n workflows for lead alerts, reminders, data syncing and scheduled reports.", tools: "n8n, webhooks, email alerts" },
  { t: "Reporting", d: "One view linking spend, leads and follow-up status, with a short written note on what to do next.", tools: "Looker Studio, Google Sheets" },
];

export type Project = { id: string; title: string; status: "Concept" | "In progress"; summary: string; flow: string[]; documents: string[] };
export const PROJECTS: Project[] = [
  { id: "meta", title: "Meta Lead Generation Campaign", status: "Concept", summary: "A planned lead generation funnel on Meta, from offer to follow-up. It shows how we structure audiences, creative and lead handling.", flow: ["Audience and offer", "Lead ad or form", "Instant alert", "Follow-up", "Lead report"], documents: ["Campaign and ad set structure", "Creative angles", "Lead tracking sheet"] },
  { id: "google", title: "Google Search Campaign", status: "Concept", summary: "A search campaign plan built around buyer intent: which searches matter, what the ad says, and where the click lands.", flow: ["Keyword research", "Search campaign", "Landing page", "Enquiry or call", "Search-term review"], documents: ["Keyword groups", "Ad copy", "Landing page outline"] },
  { id: "n8n", title: "n8n Lead Automation Workflow", status: "In progress", summary: "A workflow that logs each new lead, tells the right person, and reminds them if nobody has replied.", flow: ["New lead", "Log in sheet", "Notify owner", "Reminder if unanswered", "Weekly digest"], documents: ["Workflow diagram", "What each step does", "Setup notes"] },
  { id: "ecom", title: "E-commerce Marketing Project", status: "In progress", summary: "An e-commerce marketing plan covering catalogue ads, product pages and remarketing. Details are added as the project is documented.", flow: ["Product feed", "Ads", "Product page", "Order", "Remarketing"], documents: ["Campaign plan", "Product page review", "Remarketing audiences"] },
  { id: "cfi", title: "CFI Industrial Marketing Project", status: "Concept", summary: "A marketing plan for an industrial product line: reaching buyers, capturing enquiries and handing them to the sales team.", flow: ["Search and Meta ads", "Product enquiry page", "Sales team alert", "Quote follow-up", "Pipeline report"], documents: ["Buyer and messaging notes", "Enquiry page outline", "Lead hand-off process"] },
];

export const STEPS = [
  { t: "Listen", d: "We learn your offer, your customer and what a good lead is worth.", out: "Goal and offer summary" },
  { t: "Plan", d: "Channels, tracking and one clear first test, agreed before anything goes live.", out: "Funnel map and tracking plan" },
  { t: "Build", d: "Campaigns, pages and automations set up and tested from first click to follow-up.", out: "A tested funnel" },
  { t: "Launch", d: "We start with a small test and read the first signals closely.", out: "First test live" },
  { t: "Improve", d: "We keep what works, change what does not, and explain both.", out: "Plain-language report" },
];

export const WHY = [
  { t: "Strategy and hands-on setup", d: "We plan the funnel and we build it: campaigns, tracking, forms and workflows." },
  { t: "Tracking before spend", d: "Measurement is in place before launch, so early results can be trusted." },
  { t: "Reports that say what to do next", d: "Short notes in plain language, including what did not work." },
  { t: "Honest about what is proven", d: "Concepts are labelled as concepts. Results appear here only when they are real and approved." },
];
