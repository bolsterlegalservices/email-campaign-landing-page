"use strict";
/*
 * All landing page content lives here. Edit this file to change the page text,
 * then restart the server.
 *
 * Every heading, paragraph and list below is copied word for word from
 * https://bolsterlegal.ai/. Only form labels and messages are page-specific.
 *
 * Text fields support *asterisks* to mark the accent words (shown in the brand gradient).
 */

const IMG = "https://bolsterlegal.ai/wp-content/uploads/2026/11/";

const DEFAULT_CONTENT = {
  /* Search and social sharing. Every phrase here comes from bolsterlegal.ai.
     The page address comes from SITE_URL in .env (see README > SEO). */
  seo: {
    title: "Bolster AI | Multilayer Intelligence for Paralegal Operations",
    description:
      "Bolster AI brings artificial intelligence and experienced virtual paralegal support together to transform how law firms handle everyday casework.",
    siteName: "Bolster AI",
    locale: "en_US",
    image: "/img/og-image.png",
    imageAlt: "Bolster AI: Multilayer Intelligence for Paralegal Operations",
    imageWidth: 1200,
    imageHeight: 630,
    themeColor: "#CA142E",
    organization: {
      legalName: "Bolster AI",
      logo: "https://bolsterlegal.ai/wp-content/uploads/2026/11/logo_bolsterai.png",
      telephone: "+91 83174 63839",
      address: {
        streetAddress: "21, Wheeler Rd, Cox Town",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560005",
        addressCountry: "IN"
      }
    }
  },
  contact: {
    phone: "83174 63839",
    email: "support@bolsterlegal.com",
    address: "21, Wheeler Rd, Cox Town, Bengaluru, Karnataka 560005",
    mainSite: "https://bolsterlegal.ai/",
    contactPage: "https://bolsterlegal.ai/contact/"
  },
  nav: [
    { label: "Home", href: "#top" },
    { label: "Products", href: "#products" }
  ],
  headerCta: "Contact Us",
  hero: {
    /* Big opening line (word-by-word rise). badgeAccent is shown in the brand
       gradient; the line breaks after word number badgeBreakAfter + 1. */
    badge: "Multilayer Intelligence for Paralegal Operations",
    badgeAccent: "Intelligence",
    badgeBreakAfter: 1,
    label: "Legal Intelligence With",
    /* The headline cycles through these lines, as on the main site */
    lines: [
      { lead: "The Intelligence", accent: "of AI." },
      { lead: "The Judgment", accent: "of Humans." },
      { lead: "The Force", accent: "of Both." }
    ],
    sub: "Built on Real Paralegal Experience. Designed for the Future of Legal Work.",
    body: [
      "Bolster AI brings artificial intelligence and experienced virtual paralegal support together to transform how law firms handle everyday casework.",
      "From client Intake and document analysis to medical record retrieval, medical and billing summaries, demand preparation, discovery, and litigation support, Bolster AI is designed to simplify repetitive tasks, identify critical case details, and help legal teams move cases forward with greater efficiency."
    ],
    tagline: "One case. Multiple workflows. Less repetitive work.",
    primaryLabel: "Explore Our AI Products",
    primaryHref: "#services",
    ctaLabel: "Get Started",
    intelligence: {
      label: "Bolster Intelligence",
      steps: [
        "AI-Powered Case Intake & Data Extraction",
        "AI-Assisted Records Retrieval & Tracking",
        "Automated Medical Records & Billing",
        "AI-Driven Medical Analysis & Reconciliation",
        "AI-Assisted Demand Drafting & Preparation",
        "AI-Powered Litigation & Discovery",
        "Quality check & Attorney review"
      ]
    }
  },
  trust: {
    title: "Entrusted by premier plaintiff litigation firms nationwide",
    /* Ring row. fill = how much of the ring is drawn (0–100). "center" is shown
       inside the ring when there is no number to count. */
    items: [
      { count: 85, unit: "%", word: "Faster", label: "Turnaround Time for All Paralegal Tasks", fill: 85 },
      { count: 2000, unit: "+", label: "Law Firms Supported", fill: 100 },
      { center: "SOC 2", word: "Type II & HIPAA", label: "Enterprise Security Standards", fill: 100 },
      { count: 100, unit: "%", word: "Data Isolation", label: "Zero Training on Public Models", fill: 100 }
    ]
  },
  services: {
    title: "Our Top Features",
    body:
      "Bolster AI combines advanced AI technology with experienced virtual paralegal support to simplify the essential work of law firms. From client Intake and medical record requests to medical record summarization, demand preparation, discovery, and litigation support, our platform helps reduce manual effort, organize critical case information, and bolster productivity at every stage of case preparation.",
    items: [
      {
        title: "Client Intake & Case File Management",
        tagline: "From Scattered Documents to an Organized Case File.",
        description: [
          "Turn incoming case documents into organized, searchable, and structured case files. Bolster AI is designed to identify, extract, rename, and categorize documents while capturing essential case information, detecting inconsistencies, and highlighting missing records or important dates that require attention.",
          "By reducing manual document handling and repetitive data entry, the platform helps legal teams establish a more organized foundation for case management."
        ],
        visual: "intake",
        featuresTitle: "Key Features",
        features: [
          { title: "Document extraction", text: "Bolster AI extracts files from uploaded document packages, including compressed folders and combined PDFs containing multiple documents." },
          { title: "AI-Powered Document Identification", text: "Bolster AI recognizes police reports, medical records, medical bills, insurance documents, discovery materials, pleadings, correspondence, deposition transcripts, investigation materials, and photographs." },
          { title: "Intelligent File Renaming", text: "Automatically rename documents using your firm's preferred naming conventions, incorporating details such as client name, document type, medical provider, and relevant dates." },
          { title: "Document organization", text: "Bolster AI organizes documents into designated case folders and categories." },
          { title: "Information Extraction", text: "Bolster AI identifies parties, accident dates, claim information, insurance carriers, adjusters, attorneys, court details, and other relevant case information." },
          { title: "Case setup", text: "Bolster AI prepares structured information for creating or updating cases within the firm's case management system." },
          { title: "Missing Information Review", text: "Highlight missing documents, incomplete case details, unmatched files, and inconsistencies." },
          { title: "Deadline identification", text: "Bolster AI extracts hearing dates, deposition dates, and other documented deadlines for review and calendaring." }
        ]
      },
      {
        title: "Medical Records Retrieval (RFR)",
        visual: "rfr",
        tagline: "Know What's Requested, Received, and Still Missing.",
        description: [
          "Bolster AI is designed to simplify medical records retrieval by identifying healthcare providers, assisting in preparing request letters, organizing records and billing requests, and tracking outstanding documentation. The platform helps legal teams monitor request statuses, identify missing records, and manage follow-up activities throughout the retrieval process.",
          "By combining AI-powered information management with virtual paralegal support, Bolster AI helps law firms maintain organized medical documentation and prepare cases with greater efficiency."
        ],
        featuresTitle: "Key Features",
        features: [
          { title: "AI-Powered Provider Identification", text: "Bolster AI identifies healthcare providers and facilities referenced in available case documents." },
          { title: "Records & Billing Request Preparation", text: "Bolster AI assists in preparing medical records and billing requests using relevant provider and case information." },
          { title: "Request Status Tracking", text: "Bolster AI organizes requests and monitors which records and bills have been received or remain outstanding." },
          { title: "Missing Records Identification", text: "Flags potential gaps in medical documentation, including missing dates of service or referenced providers." },
          { title: "Follow-Up Management", text: "Helps organize pending requests and follow-up activities for virtual paralegal review and action." },
          { title: "Centralized Records Organization", text: "Keeps received medical records and bills organized for subsequent medical summarization and demand preparation." }
        ]
      },
      {
        title: "Medical Record Summarization",
        tagline: "Thousands of Medical Pages. The Details That Matter, Brought Forward.",
        description: [
          "Transform extensive medical documentation into organized medical chronologies, treatment narratives, and billing reports designed for personal injury & mass torts.",
          "Bolster AI analyzes uploaded medical records, extracts relevant clinical and financial information, and organizes it into structured, editable reports. From treatment histories to medical billing breakdowns, the platform helps legal teams review case information with greater clarity and traceability."
        ],
        visual: "chronology",
        types: {
          title: "Types of Medical Summaries We Support",
          intro: "Bolster AI generates structured medical summaries to help personal Injury law firms review medical records, understand treatment progression, and prepare cases efficiently.",
          items: [
            "Chronological Medical Summary",
            "Medical Timeline Summary",
            "Narrative Medical Summary",
            "Provider-Wise Medical Summary",
            "SOAP Medical Summary",
            "Medical Billing Summary",
            "Prior Medical History Summary",
            "California-Specific Howell Billing Report"
          ]
        },
        featuresTitle: "Key Capabilities",
        features: [
          {
            title: "Intelligent Medical Record Analysis",
            text: "Bolster AI process PDFs, scanned records, images, and Word documents to identify and organize:",
            points: [
              "Medical providers and dates of service.",
              "Injuries, diagnoses, procedures, and imaging findings.",
              "Medications, treatment plans, and recommendations.",
              "Clinical findings and billing information."
            ]
          },
          {
            title: "Comprehensive Medical Summaries",
            text: "Bolster AI convert scattered medical documentation into structured summaries tailored for legal review:",
            points: [
              "Chronological medical treatment histories.",
              "Provider-wise and SOAP-style summaries.",
              "Medical treatment narratives.",
              "Source document and page references for verification."
            ]
          },
          {
            title: "Medical Billing Analysis & Howell Reports",
            text: "Bolster AI extracts and organize medical expenses into detailed billing reports:",
            points: [
              "Provider-wise itemized billing summaries.",
              "Billed amounts, payments, adjustments, and balances.",
              "Medical expense breakdowns and Howell billing charts in Excel.",
              "Identification of potential billing discrepancies."
            ]
          },
          {
            title: "Missing Records & Treatment Gap Identification",
            text: "Bolster AI helps identify incomplete documentation and areas requiring further review:",
            points: [
              "Gaps in treatment timelines.",
              "Potentially missing medical records and bills.",
              "Relevant prior medical conditions.",
              "Checklists of outstanding documentation."
            ]
          },
          {
            title: "Automated Verification & Source Traceability",
            text: "Bolster AI make medical summaries easier to review and validate:",
            points: [
              "Flag conflicting dates, amounts, and information.",
              "Check billing calculations and identify inconsistencies.",
              "Link summarized findings to original documents and page references.",
              "Highlight items requiring manual verification."
            ]
          },
          {
            title: "Flexible, Firm-Specific Report Generation",
            text: "Bolster AI generate reports based on individual case requirements and law firm preferences:",
            points: [
              "Editable Word medical summaries and narratives.",
              "Customized Excel billing reports and Howell charts.",
              "Consistent report structures and preferred templates.",
              "Generate a medical summary, a Howell report, or both from a single upload, where supported by the selected workflow."
            ]
          }
        ]
      },
      {
        title: "AI Demand Letter Drafting",
        tagline: "From Case Records to a Complete Demand Package.",
        description: [
          "Build structured, case-specific demand letters using accident facts, liability information, medical records, billing details, and supporting evidence.",
          "Each demand is generated as an editable Word document, maintaining your firm's letterhead, structure, tables, and formatting."
        ],
        visual: "demand",
        types: {
          title: "Types of Demands Letters",
          items: ["3P Demand", "UIM Demand", "UM Demand", "Medpay Demand"]
        },
        featuresTitle: "Key Features",
        features: [
          { text: "Bolster AI extracts accident details from CHP Traffic Collision Reports, intake documents, and case records." },
          { text: "Bolster AI Identify relevant liability facts and prepare a structured liability narrative." },
          { text: "Bolster AI summarizes injuries, diagnoses, treatment chronology, and treating providers, including imaging, procedures, referrals, and future care recommendations." },
          { text: "Identify and organize medical specials (past medical expenses, future medical expenses), loss of earnings, and other economic damages." },
          { text: "Bolster AI flags missing records, bills, and unresolved discrepancies." },
          { text: "Information is drawn from uploaded case records, with missing details flagged rather than assumed." },
          { text: "Bolster AI supports third-party, 3P demand, UM/UIM, premises liability, and other relevant demand formats." },
          { text: "Bolster AI applies firm-specific demand templates and standard language." },
          { text: "Generate demand letters using your firm’s preferred language, layout, tables, and document formatting." },
          { text: "Generate a demand exhibit list, label supporting records, and prepare an exhibit index." },
          { text: "Bolster AI assembles a draft demand packet with the letter and supporting exhibits." },
          { text: "Dates, billing amounts, and page references are checked before submission." },
          { text: "Bolster AI monitors demand preparation and downloads the completed Word document for final review." },
          { text: "Your feedback and approved edits are built into our Bolster AI, which constantly learns your firm’s preferred format, language, and style, so every demand reflects your standards over time." }
        ]
      },
      {
        title: "AI Litigation & Discovery",
        tagline: "Smarter Discovery. Stronger Litigation Preparation.",
        description: [
          "Bolster AI is designed to assist law firms with preparing, reviewing, and organizing litigation documents using case-specific information and supporting evidence. From complaints and discovery responses to motions, deposition summaries, and trial exhibits, the platform helps identify inconsistencies, organize critical information, and prepare structured drafts for attorney review."
        ],
        featuresTitle: "Key Features",
        features: [
          { title: "Complaint & Pleading Preparation", text: "Bolster AI prepares complaint drafts and related pleadings using case facts, supporting documents, and firm-approved templates." },
          { title: "Discovery Drafting & Review", text: "Bolster AI generates discovery requests and proposed responses, identifies missing information, and flags inconsistencies across case documents." },
          { title: "Meet & Confer Letters", text: "Bolster AI analyzes discovery responses, identifies potential deficiencies, and prepares draft meet-and-confer correspondence." },
          { title: "Motions & Litigation Drafting", text: "Bolster AI assists with preparing motions, oppositions, declarations, and supporting documents using relevant case materials." },
          { title: "Deposition Summaries & Analysis", text: "Bolster AI generates testimony summaries, identifies important admissions and contradictions, and organizes page-line references." },
          { title: "Trial E-Binders & Exhibit Management", text: "Bolster AI organizes trial exhibits, witness materials, and supporting documents into structured electronic binders, flagging missing or duplicate items for review." }
        ]
      }
    ],

    /* Animated illustrations shown beside services with a matching `visual` key (sample data) */
    visuals: {
      /* One card: the intake email's attachments are identified, renamed and filed into the case file */
      intake: {
        inbox: "intake@yourfirm.com",
        from: "Client portal",
        time: "9:41 AM",
        subject: "New intake: rear-end collision",
        attachments: ["Police_Report.pdf", "ER_Records.pdf", "MRI_Report.pdf", "Bills.pdf", "Photos.zip"],
        identifying: "Identifying",
        caseTitle: "Rear-end collision · #2026-0412",
        /* `from` links each filed document back to its attachment above */
        groups: [
          { name: "Liability", files: [
            { from: "Police_Report.pdf", name: "2026-03-12_Police-Report.pdf", type: "Police report" },
            { from: "Photos.zip", name: "2026-03-12_Scene-Photos (14)", type: "Scene photos" }
          ] },
          { name: "Medical", files: [
            { from: "ER_Records.pdf", name: "2026-03-12_ER_St-Marys.pdf", type: "ER record" },
            { from: "MRI_Report.pdf", name: "2026-03-19_MRI_C-Spine.pdf", type: "MRI report" }
          ] },
          { name: "Billing", files: [
            { from: "Bills.pdf", name: "2026_Medical-Bills_Summary.pdf", type: "Medical bills" }
          ] }
        ],
        badgeOk: "5 files organized",
        badgeFlag: "2 deadlines flagged"
      },
      /* Records & billing requests tracked from Identified to Received */
      rfr: {
        title: "Records & billing requests",
        caseTitle: "Rear-end collision · #2026-0412",
        providers: [
          { name: "St. Mary's Hospital, ER", source: "Police report, p. 3", received: true },
          { name: "Valley Imaging Center", source: "ER records, p. 14", received: true },
          { name: "Orthopedic Associates", source: "MRI report, p. 2", received: true },
          { name: "Peak Physical Therapy", source: "Ortho consult, p. 6", received: false }
        ],
        states: { identified: "Identified", requested: "Requested", received: "Received" },
        foundIn: "Found in",
        receivedLabel: "received",
        followUp: "Follow-up queued"
      },
      /* The drafted letter scrolls from its letterhead to the signature block (no amounts shown) */
      demand: {
        file: "3P_Demand_Letter.docx",
        pageWord: "Page",
        ofWord: "of",
        pagesTotal: 12,
        drafting: "Drafting…",
        ready: "Ready for attorney review",
        firm: "Your Firm, LLP",
        date: "November 30, 2026",
        re: "RE: 3P Demand",
        greeting: "Dear Claims Adjuster,",
        pages: [
          {
            n: 1,
            heading: "Facts of the collision",
            text: [
              "On March 12, 2026, your insured rear-ended our client while she was stopped at a red light.",
              "The police report places fault on your insured."
            ],
            exhibits: ["Ex. A · Police report"]
          },
          {
            n: 5,
            heading: "Injuries and treatment",
            text: [
              "Our client was treated in the emergency department the same day.",
              "An MRI on March 19 confirmed a C5–6 disc protrusion, followed by orthopedic care and 24 physical therapy visits."
            ],
            exhibits: ["Ex. B · ER records", "Ex. C · MRI report", "Ex. D · Therapy notes"]
          },
          {
            n: 12,
            heading: "Demand",
            text: ["Please respond to this demand within 30 days of receipt."],
            closing: "Sincerely,",
            signer: "Attorney name, Your Firm, LLP",
            signHint: "Awaiting attorney signature"
          }
        ]
      },
      /* Medical records condensing into a chronology */
      chronology: {
        pages: 1284,
        pagesLabel: "pages reviewed",
        stack: ["Physical therapy", "Orthopedics", "Imaging", "Emergency dept."],
        title: "Chronological Medical Summary",
        sampleLabel: "Sample case",
        entries: [
          { date: "Mar 12", title: "Emergency department", detail: "Cervical strain, lumbar sprain", page: "p. 14" },
          { date: "Mar 19", title: "MRI, cervical spine", detail: "C5–6 disc protrusion", page: "p. 88" },
          { date: "Apr 02", title: "Orthopedic consult", detail: "Referred to physical therapy", page: "p. 131" },
          { date: "Apr–Jun", title: "Physical therapy", detail: "24 visits", page: "p. 160" },
          { date: "Jul 15", title: "Pain management", detail: "Epidural steroid injection", page: "p. 402" }
        ],
        foot: "Source document and page references for verification."
      },
      sampleLabel: "Sample case"
    }
  },
  security: {
    title: "Built for the Confidentiality *behind every legal document.*",
    items: [
      { icon: "shield", title: "HIPAA & HITECH", text: "Protected health information is handled under HIPAA and HITECH-compliant processes." },
      { icon: "chip", title: "BAA-covered AI models", text: "AI processing uses models covered by a Business Associate Agreement." },
      { icon: "key", title: "Access controls", text: "Role-based access; staff see only the matters they work on." },
      { icon: "doc", title: "NDAs & agreements", text: "Confidentiality formalized through NDAs and service agreements." },
      { icon: "user", title: "Human checkpoints", text: "No AI output reaches a client without paralegal verification." },
      { icon: "gavel", title: "Attorney supervision", text: "Attorneys stay in control: exceptions come to them with context." }
    ],
    /* The document card in the middle of the section (text from the main site) */
    card: {
      doc: "Mutual NDA - Acme Health & Co.",
      tag: "Confidential",
      viewAs: "View as",
      roles: ["Attorney", "Paralegal", "Staff"],
      checklistTitle: "Checklist",
      locked: "Not assigned to you",
      checklist: [
        { text: "Documents received and organized" },
        { text: "Key case information extracted", restricted: true },
        { text: "Relevant dates and details identified" },
        { text: "Missing information and potential gaps flagged", restricted: true }
      ],
      flow: [["AI", "draft"], ["Paralegal", "check"], ["Attorney", "approval"]],
      badge: "Verified by paralegal"
    }
  },
  escalation: {
    title: "How unresolved information is escalated",
    mock: {
      title: "Medical Records Summary",
      meta: "Case file · Page 14 of 62",
      fields: ["Patient", "Provider"],
      dateLabel: "Date of injury",
      dates: ["Mar 14", "Mar 18"],
      vs: "vs",
      status: [
        { text: "Discrepancy Detected", who: "AI" },
        { text: "Records Cross-Checked", who: "Paralegal" },
        { text: "Attorney Review Pending", who: "Attorney" }
      ],
      states: ["In review", "Logged"]
    },
    items: [
      { title: "AI flags uncertainty", text: "Low-confidence or conflicting facts are marked, never guessed." },
      { title: "Paralegal investigates", text: "The reviewer checks the source and resolves what the record supports." },
      { title: "Attorney decides", text: "Anything still open goes to your attorney as a clear, cited question." },
      { title: "Logged & delivered", text: "The resolution is recorded and the deliverable is finalized." }
    ]
  },
  firms: {
    title: "Built for the *Way Your Law Firm Works.*",
    body:
      "Whether you're a solo practitioner or a small, midsize, or large law firm, Bolster AI combines automation with experienced virtual paralegal support to simplify everyday legal work. By reducing repetitive, time-consuming tasks, it helps firms save time, lower operating costs, and make better use of available resources. As caseloads increase, Bolster AI helps ease staff workloads, improve efficiency, and meet growing demands without the need for additional in-house hiring.",
    items: [
      { title: "Solo Practitioners", image: IMG + "Solo-Practitioners.jpeg", alt: "Solo Practitioners legal casework solutions" },
      { title: "Small Law Firms", image: IMG + "Small-Law-Firms.jpeg", alt: "Small Law Firms legal document workflows" },
      { title: "Mid-Sized Law Firms", image: IMG + "Mid-Sized-Law-Firms.jpeg", alt: "Mid-Sized Law Firms legal casework and demand drafting" },
      { title: "Large Law Firms", image: IMG + "Large-Law-Firms.jpeg", alt: "Large Law Firms high-volume litigation and paralegal operations" }
    ]
  },
  products: {
    title: "Where AI Innovation Meets *Legal Expertise.*",
    body:
      "From AI-powered legal tools and expert-assisted legal workflows to an integrated SaaS and AI legal operations platform, Bolster brings advanced technology and legal expertise together to support the way your firm operates.",
    items: [
      {
        title: "Bolster AI Workspace",
        tagline: "Your firm's workflow. Powered by Bolster AI.",
        text: "AI-powered legal workflows that work with your firm's templates and formats. We generate the deliverables; your in-house team reviews, and approves them.",
        points: [
          "AI-powered client intake processing",
          "Medical record summaries in minutes",
          "AI-assisted demand letter drafting",
          "AI-Powered litigation & discovery",
          "Outputs aligned with your firm's templates and formats",
          "Faster document turnaround with consistent formatting",
          "Your attorneys retain full review and approval control",
          "Protect sensitive client and case information with secure access controls and data protection measures."
        ],
        ctaLabel: "Get Demo"
      },
      {
        title: "Bolster Assisted",
        tagline: "AI-powered legal workflows. Strengthened by expert human review.",
        text: "Combine Bolster AI's intelligent processing and drafting capabilities with our experienced in-house virtual paralegals, bringing technology and professional expertise together across your legal workflows.",
        points: [
          "AI-powered support across the legal case lifecycle, from Intake to litigation.",
          "AI-generated outputs reviewed & verified by experienced virtual paralegals for accuracy, consistency, & completeness.",
          "Qualified doctors, nurses, lawyers, paralegals, and other experienced legal professionals.",
          "300+ Experienced Virtual Paralegals",
          "15+ years of experience in virtual legal support.",
          "Dedicated in-house teams for high-volume caseloads.",
          "Quality-checked deliverables ready for attorney review."
        ],
        ctaLabel: "Get Demo"
      },
      {
        title: "Bolster One",
        tagline: "Case management system Integrated with AI paralegal solutions",
        points: [
          "Integrated legal operations platform combining case management and AI-powered solutions.",
          "AI powered by MILO (Multilayer Intelligence for Legal Operations) powering intelligent paralegal workflows.",
          "AI tools for Client Intake, Case Assessment, Medical Records Retrieval, Medical, Billing & Howell Summaries, Demand Preparations, Discovery, Litigation, and Legal Drafting.",
          "Ready-to-use AI tools, individual modules, and integrated workflow solutions.",
          "AI features and workflow enhancements, including document automation, data extraction, case tracking, and reporting.",
          "AI development and integration support to enhance your existing legal systems.",
          "Flexible access to Bolster's virtual paralegal expertise when human support is required."
        ],
        ctaLabel: "Know More"
      }
    ]
  },
  demo: {
    eyebrow: "Contact Us",
    title: "Get Started",
    contactLabel: "Get in Touch",
    contactLink: "Contact Our Team →",
    firmSizes: ["Solo Practitioners", "Small Law Firms", "Mid-Sized Law Firms", "Large Law Firms"],
    submitLabel: "Get Started",
    consentText: "I agree to be contacted by Bolster AI about my request.",
    successTitle: "Thank you. We'll be in touch shortly.",
    successBody: "A member of the Bolster AI team will contact you to schedule your demo."
  },
  footer: {
    blurb: "Combining AI technology with experienced virtual paralegal support to help law firms manage everyday legal work more efficiently.",
    quickLinks: [
      { label: "Home", href: "https://bolsterlegal.ai/" },
      { label: "About Us", href: "https://bolsterlegal.ai/about-us/" },
      { label: "Features", href: "https://bolsterlegal.ai/features/" },
      { label: "Products", href: "https://bolsterlegal.ai/products/" },
      { label: "Contact", href: "https://bolsterlegal.ai/contact/" }
    ],
    explore: [
      { label: "Platform Features", href: "https://bolsterlegal.ai/features/" },
      { label: "AI Solutions & Products", href: "https://bolsterlegal.ai/products/" },
      { label: "About Bolster AI", href: "https://bolsterlegal.ai/about-us/" },
      { label: "Request a Consultation", href: "https://bolsterlegal.ai/contact/" }
    ]
  }
};

module.exports = { CONTENT: DEFAULT_CONTENT };
