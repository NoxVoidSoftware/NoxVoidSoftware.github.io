// Editorial fields used verbatim on both the index and the product detail pages.
// Commercial limits belong on the linked plan or Marketplace page, not in this catalog.
module.exports = [
  {
    slug: "clientstatus",
    searchTitle: "ClientStatus: Client Portals for Order Tracking",
    contentUpdated: "2026-12-19",
    name: "ClientStatus",
    family: "cloud",
    label: "Client portals",
    canonical: "clientstatus.html",
    url: "https://clientstatus.cloud",
    pricing: "https://clientstatus.cloud/en/pricing",
    short:
      "Give clients a link to their order status, so they can check progress without asking for an update.",
    features: [
      [
        "Share a status page",
        "Send a client their own tracking link. They can see the order without creating an account.",
      ],
      [
        "Show the next milestone",
        "Organize work into stages so clients can see what has happened and what comes next.",
      ],
      [
        "Work from a spreadsheet",
        "Paid plans can sync order information with Google Sheets. Check the plan page for availability.",
      ],
    ],
  },
  {
    slug: "collectly",
    searchTitle: "Collectly: Client Document Collection Checklists",
    contentUpdated: "2026-12-19",
    name: "Collectly",
    family: "cloud",
    label: "Document collection",
    canonical: "collectly.html",
    url: "https://collectly.cloud",
    short:
      "Send clients one checklist for files and answers. See what is still missing without digging through email.",
    features: [
      [
        "Choose what to request",
        "List the documents or answers you need for this request.",
      ],
      [
        "Share a single link",
        "Clients submit items from the request page without signing up for a Collectly account.",
      ],
      [
        "Track the submission",
        "See which items the client has sent and which ones are still outstanding.",
      ],
    ],
  },
  {
    slug: "caseforge",
    searchTitle: "CaseForge: Legal Case Management and Document Templates",
    contentUpdated: "2026-12-19",
    name: "CaseForge",
    family: "cloud",
    label: "Legal casework",
    canonical: "caseforge.html",
    url: "https://www.caseforge.cloud",
    short:
      "Keep case details in one place and turn reusable templates into documents ready for review.",
    features: [
      [
        "Organize a case",
        "Keep case information together instead of retyping it for each new document.",
      ],
      [
        "Reuse your templates",
        "Set up variables for the details that change between clients and matters.",
      ],
      [
        "Export a document",
        "Use case data to generate DOCX or PDF files for the next step in your workflow.",
      ],
    ],
  },
  {
    slug: "collectly-jira",
    searchTitle: "Collectly for Jira: Client Forms and Document Requests",
    contentUpdated: "2026-12-19",
    name: "Collectly for Jira",
    family: "jira",
    label: "External requests",
    canonical: "collectly-jira.html",
    app: "collectly-jira",
    id: "2837900681",
    official: "Collectly: Client Forms & Document Requests for Jira",
    short:
      "Request forms and files from people outside Jira, then review what they send alongside the issue.",
    features: [
      [
        "Start from an issue",
        "Create a request for the documents and answers your team needs.",
      ],
      [
        "Bring the client in",
        "Share a form; the recipient does not need a Jira license to reply.",
      ],
      [
        "Review the handoff",
        "Approve or reject submitted items from Jira and follow up on what is missing.",
      ],
    ],
  },
  {
    slug: "cyclepulse",
    searchTitle: "CyclePulse: Time in Status and Cycle Time for Jira",
    contentUpdated: "2026-12-19",
    name: "CyclePulse",
    family: "jira",
    label: "Flow metrics",
    canonical: "cyclepulse-jira.html",
    app: "cyclepulse",
    id: "2654786961",
    short:
      "See where issues wait. Measure time in status, lead time and cycle time against your working calendar.",
    features: [
      [
        "Define working time",
        "Set working calendars so elapsed time reflects the hours your team actually works.",
      ],
      [
        "Follow the bottleneck",
        "Compare time in status with lead and cycle time to understand where work slows down.",
      ],
      [
        "Put metrics to work",
        "Use numeric fields in JQL and automation, or export the figures to XLSX or CSV.",
      ],
    ],
  },
  {
    slug: "domainguard",
    searchTitle: "DomainGuard: Customer Domain Routing for Jira Service Management",
    contentUpdated: "2026-12-19",
    name: "DomainGuard",
    family: "jira",
    label: "Service desk routing",
    canonical: "domainguard-jira.html",
    app: "domainguard",
    id: "1939737654",
    short:
      "Route Jira Service Management customers to the right organization based on their email domain.",
    features: [
      [
        "Map customer domains",
        "Associate an email domain with the organization that should receive its customers.",
      ],
      [
        "Handle exceptions",
        "Filter freemail domains and keep unknown-domain requests private.",
      ],
      [
        "Bring existing customers along",
        "Sync customers already on your service desk against your domain mappings.",
      ],
    ],
  },
  {
    slug: "wishly",
    searchTitle: "Wishly: Public Feedback Portal for Jira Product Discovery",
    contentUpdated: "2026-12-19",
    name: "Wishly",
    family: "jira",
    label: "Product feedback",
    canonical: "wishly-jira.html",
    app: "wishly",
    id: "3839714471",
    official: "Wishly: Public Feedback Portal for Jira Product Discovery",
    short:
      "Give customers a place to suggest and vote on ideas, and bring that feedback into Jira Product Discovery.",
    features: [
      [
        "Open a feedback portal",
        "Share a branded place for customers to submit ideas and vote without an Atlassian account.",
      ],
      [
        "Review contributions",
        "Moderate feedback before using it to inform your product work.",
      ],
      [
        "Close the loop",
        "Show your roadmap and sync vote and company counts to Jira Product Discovery.",
      ],
    ],
  },
];
