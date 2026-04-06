import { useState, useEffect, useRef } from "react";

const NAV = [
  { cat: "Getting Started", color: "#6D28D9", items: [
    { id: "about", label: "About Recur Club" },
    { id: "products", label: "Our Products" },
    { id: "ecosystem", label: "User Ecosystem" },
  ]},
  { cat: "Platform", color: "#0E7490", items: [
    { id: "aica-platform", label: "AICA Platform" },
    { id: "aica-report", label: "AICA Report" },
    { id: "admin", label: "Admin & Config" },
  ]},
  { cat: "Workflows", color: "#047857", items: [
    { id: "deal-lifecycle", label: "Deal Lifecycle" },
    { id: "borrower-journey", label: "Borrower Journey" },
    { id: "team-roles", label: "Team Roles" },
  ]},
  { cat: "Reference", color: "#B91C1C", items: [
    { id: "debt-products", label: "Debt Products" },
    { id: "glossary", label: "Glossary" },
  ]},
];
const ALL = NAV.flatMap(n => n.items);

const TITLES = {
  "about": ["About Recur Club", "What we do, why we exist, and how we work"],
  "products": ["Our Products", "Recur Swift, Recur Scale, and AICA explained"],
  "ecosystem": ["User Ecosystem", "Borrowers, Lenders, Partners, and Internal Team"],
  "aica-platform": ["AICA Platform", "Every screen and feature explained with screenshots"],
  "aica-report": ["AICA Report", "The AI-powered credit profile in detail"],
  "admin": ["Admin & Configuration", "Team management, partners, lenders, and preferences"],
  "deal-lifecycle": ["Deal Lifecycle", "From lead creation to fee collection"],
  "borrower-journey": ["Borrower Journey", "The end-to-end company experience"],
  "team-roles": ["Team Roles", "Who does what inside Recur Club"],
  "debt-products": ["Debt Products", "Every product across Swift and Scale"],
  "glossary": ["Glossary", "Finance and platform terms explained"],
};

/* -- Shared Components -- */

function Img({ src, alt }) {
  return (
    <figure style={{ margin: "20px 0", borderRadius: 8, overflow: "hidden", border: "1px solid #e2e0dc", background: "#fff" }}>
      <img src={"/screenshots/" + src} alt={alt || ""} style={{ width: "100%", display: "block" }} onError={e => { e.target.parentElement.style.display = "none"; }} />
      {alt && <figcaption style={{ padding: "8px 14px", fontSize: "12.5px", color: "#8a8780", borderTop: "1px solid #e2e0dc", lineHeight: 1.5 }}>{alt}</figcaption>}
    </figure>
  );
}

function Tag({ children, color }) {
  return <span style={{ display: "inline-block", fontSize: "11px", fontWeight: 600, padding: "2px 9px", borderRadius: 4, background: (color || "#6D28D9") + "0F", color: color || "#6D28D9", letterSpacing: "0.3px" }}>{children}</span>;
}

function H2({ children }) {
  return <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1c1b18", margin: "32px 0 12px", paddingBottom: 8, borderBottom: "1px solid #e8e6e1", letterSpacing: "-0.3px" }}>{children}</h2>;
}

function H3({ children }) {
  return <h3 style={{ fontSize: "14.5px", fontWeight: 700, color: "#1c1b18", margin: "24px 0 8px", letterSpacing: "-0.2px" }}>{children}</h3>;
}

function P({ children }) {
  return <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#4a4843", margin: "0 0 14px" }}>{children}</p>;
}

function Callout({ children, type }) {
  const colors = { info: ["#6D28D9", "#F5F3FF"], tip: ["#047857", "#ECFDF5"], warn: ["#B45309", "#FFFBEB"] };
  const [c, bg] = colors[type] || colors.info;
  return (
    <div style={{ padding: "14px 16px", borderRadius: 8, background: bg, borderLeft: `3px solid ${c}`, margin: "16px 0", fontSize: "13px", lineHeight: 1.65, color: "#4a4843" }}>
      {children}
    </div>
  );
}

function Table({ headers, rows }) {
  return (
    <div style={{ overflowX: "auto", margin: "16px 0", borderRadius: 8, border: "1px solid #e2e0dc" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
        <thead>
          <tr>{headers.map((h, i) => <th key={i} style={{ textAlign: "left", padding: "10px 14px", background: "#F5F3FF", borderBottom: "1px solid #e2e0dc", fontWeight: 700, color: "#1c1b18", fontSize: "12px", letterSpacing: "0.3px" }}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={{ padding: "10px 14px", borderBottom: "1px solid #eeedea", color: "#4a4843", lineHeight: 1.5, verticalAlign: "top" }}>{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #e2e0dc", marginBottom: 20 }}>
      {tabs.map((t, i) => (
        <button key={i} onClick={() => onChange(i)} style={{
          padding: "10px 18px", fontSize: "13px", fontWeight: active === i ? 700 : 500,
          color: active === i ? "#6D28D9" : "#8a8780", background: "none", border: "none",
          borderBottom: active === i ? "2px solid #6D28D9" : "2px solid transparent",
          cursor: "pointer", transition: "all 0.15s"
        }}>{t}</button>
      ))}
    </div>
  );
}

/* -- Page Components -- */

function About() {
  return (<div>
    <P>Recur Club is India's largest AI-native debt marketplace, founded in 2021 by Eklavya Gupta and Abhinav Sherwal. We connect companies who need debt capital with 100+ institutional lenders - banks, NBFCs, AIFs, credit funds, and family offices.</P>
    <Callout type="info">Think of Recur Club as an <strong>investment bank for debt</strong>. We structure the right capital at the right stage of a company's growth, powered by our AI engine AICA.</Callout>
    <H2>The Problem We Solve</H2>
    <P>Raising debt in India has traditionally been slow, opaque, and fragmented. Founders spend months approaching different lenders, filling repetitive paperwork, and getting stuck in endless follow-ups. Recur Club makes this process fast, transparent, and founder-first.</P>
    <Table headers={["Before Recur", "With Recur"]} rows={[
      ["3+ months for structured capital", "Under 3 weeks (unsecured in 48 hrs)"],
      ["Approach lenders one by one", "100+ lenders matched automatically"],
      ["No visibility on deal status", "Real-time tracking for every deal"],
      ["Repetitive documentation per lender", "Upload once, share with all"],
    ]} />
    <H2>Who Are Our Customers</H2>
    <P>Startups (seed to Series D+), SMEs, MSMEs, and mid-sized corporates. Any business earning INR 5 Cr+ in annual revenue. We operate across SaaS, D2C, manufacturing, pharma, agriculture, solar, EVs, and more.</P>
    <H2>Revenue Model</H2>
    <P>Recur earns a fee (typically a percentage of the sanctioned amount) when a deal is successfully disbursed. For larger, structured deals there are mandate-based advisory fees as well.</P>
    <H2>Key Milestones</H2>
    <Table headers={["Milestone", "Detail"]} rows={[
      ["Founded", "2021, Delhi, India"],
      ["Series A", "$50M raised (Sept 2025) led by InfoEdge Ventures"],
      ["Companies connected", "2,000+"],
      ["Lenders on platform", "100+"],
      ["Debt sanctions facilitated", "INR 3,000+ Cr"],
      ["Products offered", "30+ customised debt products"],
      ["2030 goal", "Power 2% of India's $1T SME debt market"],
    ]} />
  </div>);
}

function Products() {
  const [t, setT] = useState(0);
  return (<div>
    <P>Recur Club has three core products. <strong>Recur Swift</strong> and <strong>Recur Scale</strong> are the borrower-facing offerings (different speed and scale), while <strong>AICA</strong> is the AI engine that powers everything underneath.</P>
    <Tabs tabs={["Recur Swift", "Recur Scale", "AICA"]} active={t} onChange={setT} />
    {t === 0 && <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}><Tag color="#6D28D9">Borrower-facing</Tag><Tag color="#047857">Up to INR 10 Cr</Tag></div>
      <P>Recur Swift is the fast-track product for early-stage startups. It provides unsecured, cashflow-based financing with minimal documentation. Capital can hit the borrower's account in as little as 48 hours.</P>
      <H3>Target Audience</H3>
      <P>Startups with INR 5 Crores+ annual revenue.</P>
      <H3>Sub-products</H3>
      <Table headers={["Product", "Description"]} rows={[
        ["Recurring Revenue Financing", "For SaaS/subscription businesses with predictable MRR/ARR"],
        ["Working Capital Financing", "Short-term capital for operations, inventory, payroll"],
      ]} />
      <Callout type="tip">Learn more at <a href="https://www.recurclub.com/products/recur-swift" target="_blank" rel="noopener noreferrer" style={{ color: "#047857" }}>recurclub.com/products/recur-swift</a></Callout>
    </div>}
    {t === 1 && <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}><Tag color="#0E7490">Borrower-facing</Tag><Tag color="#047857">Up to INR 250 Cr</Tag></div>
      <P>Recur Scale is designed for larger companies needing structured, higher-value debt. It covers both secured and unsecured instruments with complex credit structuring - like a true debt investment bank.</P>
      <H3>Target Audience</H3>
      <P>Startups and SMEs with INR 40 Crores+ annual revenue.</P>
      <H3>Sub-products</H3>
      <Table headers={["Product", "Type"]} rows={[
        ["Secured Term Loans", "Secured"], ["Venture Debt", "Unsecured"], ["Invoice Financing", "Trade"],
        ["Lease Financing", "Secured"], ["Structured Debt", "Custom"], ["WCDL", "Unsecured"],
        ["Bill Discounting", "Trade"], ["Vendor Financing", "Trade"], ["Channel Financing", "Trade"],
      ]} />
      <Callout type="tip">Learn more at <a href="https://www.recurclub.com/products/recur-scale" target="_blank" rel="noopener noreferrer" style={{ color: "#047857" }}>recurclub.com/products/recur-scale</a></Callout>
    </div>}
    {t === 2 && <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}><Tag color="#B91C1C">Internal + External</Tag><Tag color="#047857">AI Engine</Tag></div>
      <P>AICA (AI Credit Analyst) is Recur's proprietary AI engine. It evaluates businesses across 200+ parameters in real-time, generating comprehensive credit reports. AICA is not just internal - it's a standalone product trusted by 100+ banks, NBFCs, and credit funds.</P>
      <H3>Core Capabilities</H3>
      <Table headers={["Feature", "What It Does"]} rows={[
        ["Credit Reports", "Auto-generated from GST, banking, MCA, bureaus, financials"],
        ["Ask AICA", "Natural language chatbot for querying company data"],
        ["Debt Options Engine", "Matches borrowers with best products and lenders"],
        ["Magic Upload", "Email-based smart document ingestion and classification"],
        ["PDF Reports", "Lender-ready reports generated in one click"],
      ]} />
      <Callout type="tip">Explore AICA at <a href="https://www.aicatech.in" target="_blank" rel="noopener noreferrer" style={{ color: "#047857" }}>aicatech.in</a></Callout>
    </div>}
  </div>);
}

function Ecosystem() {
  const [t, setT] = useState(0);
  const data = [
    { who: "Startups, SMEs, MSMEs, corporates seeking debt capital", portal: "/company/*", items: ["Signs up on Recur or is added via Add Lead", "Uploads financial data (bank statements, GST, financials, KYC)", "Gets AI-generated AICA credit report", "Receives debt product recommendations with lender matches", "Signs mandate to formalise advisory", "Tracks deal progress in Borrower Portal"] },
    { who: "Banks, NBFCs, AIFs, credit funds, family offices (100+)", portal: "/lender/*", items: ["Sets investment preferences (product types, sectors, eligibility)", "Receives matched deals from the DCM team", "Reviews AICA reports and dataroom documents", "Issues IPA, then Sanction Letter, then Disbursal", "Can accept, pass, or request more info on each deal"] },
    { who: "CAs, financial advisors, DSAs, consultants who refer borrowers", portal: "Partner view (limited access)", items: ["Signs up via partner invite link", "Refers companies to Recur Club", "Tracks deal progress for their referrals", "Earns referral fees on successful disbursals", "Limited access - no admin or configuration controls"] },
    { who: "CapC, DCM, Ops, Product, Tech, Leadership", portal: "/investor/app/*", items: ["Manages entire deal pipeline via admin portal", "Assigns leads, creates mandates, shares deals with lenders", "Monitors data collection, follow-ups, deal progress", "Uses AICA reports for credit analysis and lender pitches", "Handles Magic Upload and borrower onboarding"] },
  ];
  const labels = ["Borrower", "Lender", "Partner", "Recur Team"];
  return (<div>
    <P>Four user types interact within the Recur ecosystem. Each has a distinct role and portal.</P>
    <Tabs tabs={labels} active={t} onChange={setT} />
    <P><em>{data[t].who}</em></P>
    <H3>What they do</H3>
    <ol style={{ paddingLeft: 20, margin: "0 0 14px" }}>
      {data[t].items.map((item, i) => <li key={i} style={{ fontSize: "13.5px", lineHeight: 1.7, color: "#4a4843", marginBottom: 4 }}>{item}</li>)}
    </ol>
  </div>);
}

function AicaPlatform() {
  const [t, setT] = useState(0);
  const tabs = ["Leads", "Deals", "Debt Options", "Dataroom", "Data Pending", "Magic Upload"];
  const content = [
    { img: "leads.jpg", cap: "Leads page - 12,000+ companies with status, lead owner, and source tracking", sections: [
      ["What it is", "A table of all companies added to Recur through inbound sign-ups, partner referrals, or manual additions by the CapC team."],
      ["Key columns", "Company Name, Lead Owner, Status (New/Contacted/Qualified), Relationship Status, Lead Source (Inbound/Partner), Green Channel, Preliminary Check, Partner Name."],
      ["Key actions", "Search/Add Lead (top bar), Add Lead button (CIN/PAN/GSTIN lookup), assign owners, add internal comments, filter and sort, save custom views."],
      ["Who uses it", "Primarily the CapC (Capital Consultant) team. They qualify leads and convert them into mandates."],
    ]},
    { img: "deals-deal-view.jpg", cap: "Deal View - one row per company-lender pair with status, product, and amount", sections: [
      ["Deal View", "Every individual deal as one row per company-lender pair. Shows Company Name, Lender Name, Product, Status, Responsibility (CapC/DCM), Internal Comments, Amount, Closing Month."],
      ["Mandate View", "Groups deals by mandate. Each mandate row is expandable to show individual lender deals underneath. 3,200+ mandates tracked."],
      ["Comments thread", "Side panel opens on click - timestamped notes, call logs, @mentions, rich text formatting. Full history with author and timestamp."],
    ]},
    { img: "debt-options.jpg", cap: "Debt Options - product recommendations with probability scores and lender matches", sections: [
      ["What it shows", "For a given mandate (amount + tenure), AICA recommends debt products ranked by match probability. Shows product name, probability %, lender count, amount, tenure, ROI, security."],
      ["Edit Profile", "Adjust company financials (Audited vs Discussion vs Actual Data) to re-run the matching. Fields include Revenue, EBITDA, PAT, Debt Repayments."],
      ["Share Mandate", "After selecting products, this creates actual deals with matched lenders. This is the handoff point from CapC to DCM."],
    ]},
    { img: "dataroom.jpg", cap: "Dataroom - organized document folders for each company", sections: [
      ["What it is", "Folder-based document storage per company. All financial and legal documents uploaded by the borrower or team."],
      ["Folder structure", "Audited Financials, Additional Documents, Shareholding Pattern, Debt Schedule and Sanction Letters, Company KYC, Ageing Details."],
      ["Features", "Active/Archived tabs, document status tracking (New/Reviewed), Download New button for bulk download."],
    ]},
    { img: "data-pending.jpg", cap: "Data Pending - outstanding document requests with completion tracking", sections: [
      ["What it is", "Lists all pending data requests for a company - bank statements, GST connect, debtor ageing, financial projections, bureau consent, PAN, Aadhaar."],
      ["Each item shows", "Description of what is needed, Data Type dropdown, Source tag (Additional Data or product-specific), Mark Complete button."],
      ["Bottom actions", "Add Clarification, Update Duration, Archive, User List, Compose Email."],
    ]},
    { img: "magic-upload.jpg", cap: "Magic Upload - auto-classifies emailed documents by type", sections: [
      ["How it works", "Documents emailed to a company's Recur inbox are automatically captured, classified by type, and tagged to the right organisation."],
      ["Three tabs", "All (everything), Tagged (auto-classified files), Untagged (files awaiting classification - currently 5,223+)."],
      ["Auto-classification types", "Bank Statements, Debt Schedule, Sanction Letter, Company ITR Filings, GST Certificate, Director Aadhaar Card, Bank Statement Reports, Related Party Documents."],
    ]},
  ];
  return (<div>
    <P>The AICA platform is the daily workspace for the internal team. Below is every major section explained with screenshots.</P>
    <Tabs tabs={tabs} active={t} onChange={setT} />
    <Img src={content[t].img} alt={content[t].cap} />
    {content[t].sections.map(([label, text], i) => (
      <div key={i} style={{ marginBottom: 14 }}>
        <H3>{label}</H3>
        <P>{text}</P>
      </div>
    ))}
  </div>);
}

function AicaReport() {
  const [t, setT] = useState(0);
  const tabs = ["Overview", "Risk Grade", "Compliances", "Financials", "Other Sections"];
  const imgs = ["aica-overview.jpg", "risk-grade.jpg", "compliances.jpg", "financials.jpg", null];
  const caps = [
    "AICA Report Overview - AI-generated company profile with Ask AICA chatbot",
    "Credit Rating and Risk Grade across five dimensions",
    "GSTR-1, GSTR-3B, and EPF filing status month by month",
    "Audited Financials with multi-year Balance Sheet data",
    null
  ];
  const texts = [
    "The Overview tab is the heart of every company profile. It shows an AI-generated company overview with product offerings, customers, and geographies. Below that you will find sector tags, sectoral performance analysis, basic details (PAN, CIN, GSTIN), sector/industry outlook with market size and CAGR, a key competitors comparison table (AI-generated), credit rating from agencies like CRISIL and CARE, management profiles with AI-generated bios, a multi-year financial summary, funding history, and employee count trends. The Ask AICA chatbot sits at the top and lets you query anything about the company in natural language.",
    "This section shows credit ratings from agencies like CRISIL and CARE with long-term and short-term ratings and outlook (Stable/Negative). The Risk Grade aggregates scores across five dimensions: Business Operations, Financial, Management, Governance, and Legal & Regulatory. The scale goes from Low (green) through Medium (yellow), High (orange), to Severe (red). Each dimension is scored independently.",
    "Month-by-month filing status for GSTR-1, GSTR-3B, and EPF. Each month shows On-Time (green check), Delayed (yellow check), Default (red dot), or Data Unavailable (dash). The on-time percentage is displayed prominently at the top. Data sourced from MCA. Auditor's Comments accessible via button.",
    "Three sub-tabs available: Audited Financials (Balance Sheet, Profit and Loss, Cash Flow), Provisional Financials (unaudited/interim), and Cashflow from Banking (derived from bank statement analysis). Multi-year view from FY19-20 onwards. Toggle between Standalone and Consolidated. AI actions available: Summarize Auditor Comments and Key Audited Highlights.",
    "Additional sidebar sections include: Related Parties (directors, holding companies, subsidiaries, shareholders above 5%, JVs, sister concerns with risk scores), Legal and Risk Checks (regulatory checks for PEP, Global Sanctions, AML, Adverse Press, Watchlists plus legal cases), Credit Bureau (director-level scores from Equifax and Experian), GST Revenue and GST Expenses (monthly trends), Banking (bank statement analysis), Debt Details (MCA charge details showing which banks hold charges), and Reconciliation (cross-source data verification).",
  ];
  return (<div>
    <P>When you click into any company, you see the AICA Report - a tabbed credit deep-dive powered by AI. The left sidebar contains 10+ sections.</P>
    <Tabs tabs={tabs} active={t} onChange={setT} />
    {imgs[t] && <Img src={imgs[t]} alt={caps[t]} />}
    <P>{texts[t]}</P>
    {t === 0 && <Img src="ask-aica.jpg" alt="Ask AICA chatbot - natural language queries with suggested prompts" />}
  </div>);
}

function Admin() {
  const cards = [
    { title: "Manage Team", text: "Add or remove team members, assign Admin roles, and view verification status. All Recur employees are listed here with their email, phone, job role, and user type.", color: "#6D28D9" },
    { title: "Manage Partners", text: "Track channel partners who refer borrowers. Key fields include Green Channel status (fast-track flag), Profile Grade (Silver, Platinum), Partner Type, assigned Partner Owner, and internal comments.", color: "#7C3AED" },
    { title: "Manage Lenders", text: "Directory of 100+ lending partners. Shows Lender Name, Lender Type (Individual, Credit Fund, NBFC, Bank), Profile Grade, assigned Lender Owner, active Investment Preferences count, and internal comments.", color: "#8B5CF6" },
    { title: "Investment Preferences", text: "27 loan type templates that define what each lender is looking for. Each template has a completion percentage, last updated date, updated by, and an active/inactive toggle. This data powers the Debt Options matching engine.", color: "#A78BFA" },
    { title: "Per-Company Actions", text: "The three-dot menu on any company provides quick access to: View Account, View One Pager, View Engagement Letter, View Bureau and KYC Consent, View NDA, Invite User, Export Investment Report, Generate PDF Report, Compose Email, and Manage Users.", color: "#6D28D9" },
  ];
  return (<div>
    <P>The admin section controls team, partner, and lender management. Accessible via the profile dropdown in the top-right corner of the platform.</P>
    <Img src="settings.jpg" alt="Settings dropdown showing all admin options - profile, team, partners, lenders, integrations" />
    <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
      {cards.map((card, i) => (
        <div key={i} style={{ background: "#F9F5FF", border: "1px solid #E9DFFC", borderRadius: 10, padding: "18px 20px", borderLeft: `4px solid ${card.color}` }}>
          <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1c1b18", margin: "0 0 8px" }}>{card.title}</h3>
          <p style={{ fontSize: "13.5px", lineHeight: 1.65, color: "#4a4843", margin: 0 }}>{card.text}</p>
        </div>
      ))}
    </div>
    <Img src="manage-lenders.jpg" alt="Manage Lenders - directory with type, grade, owner, and active preferences" />
    <H2>Investment Preferences</H2>
    <P>27 loan type templates that define what each lender is looking for. Each template has a completion percentage, last updated date, updated by, and an active/inactive toggle. This data powers the Debt Options matching engine.</P>
    <Img src="investment-prefs.jpg" alt="Investment Preferences - 27 loan templates with completion tracking and active toggles" />
    <H2>Per-Company Actions</H2>
    <P>The three-dot menu on any company provides quick access to: View Account, View One Pager, View Engagement Letter, View Bureau and KYC Consent, View NDA, Invite User, Export Investment Report, Generate PDF Report, Compose Email, and Manage Users.</P>
  </div>);
}

function DealLifecycle() {
  return (<div>
    <P>Every deal at Recur Club follows a structured lifecycle. The table below shows each stage, who owns it, and what happens.</P>
    <Table headers={["#", "Stage", "Owner", "What Happens"]} rows={[
      ["1", "Lead Created", "CapC", "Company enters the system via inbound, referral, or manual addition. Lead owner assigned."],
      ["2", "Data Collection", "CapC + Ops", "Borrower uploads documents. Team requests bank statements, GST, financials, KYC via Data Pending."],
      ["3", "AICA Report Generated", "System / CapC", "AICA auto-generates credit report with risk grade, financials, compliances, legal checks."],
      ["4", "Mandate Created", "CapC", "Amount, tenure, and product agreed with borrower. Mandate created and engagement letter shared."],
      ["5", "Debt Options Reviewed", "CapC", "AICA recommends products and lenders. CapC selects best-fit based on probability and needs."],
      ["6", "Deal Shared", "DCM", "Selected deals shared with matched lenders. DCM takes ownership of lender relationship."],
      ["7", "Interest Received", "DCM", "Lender indicates interest. May request more info or pass. DCM follows up."],
      ["8", "IPA Received and Accepted", "DCM + CapC", "Lender issues In-Principle Approval. Borrower reviews terms and accepts or negotiates."],
      ["9", "SL Received and Accepted", "DCM", "Sanction Letter with final terms issued. Borrower signs. Deal formally sanctioned."],
      ["10", "Disbursed", "DCM + Ops", "Post-SL formalities completed. Funds hit borrower's account."],
      ["11", "Fee Received", "Finance", "Recur Club's advisory fee is collected. Deal is closed."],
    ]} />
    <H2>Deal Statuses Reference</H2>
    <Callout type="info">The platform tracks granular sub-statuses: Draft, Review Base Data, First Deal Shared, Shared, Interested, Interest Received, IPA Received, IPA Awaited, IPA Accepted, Need Info (Pre/Post IPA/SL), SL Awaited, SL Received, SL Accepted, Disbursal Pending, Disbursed, Fee Received, Passed (Pre/Post IPA), Unresponsive (Pre/Post IPA), All Passed, All Unresponsive.</Callout>
  </div>);
}

function BorrowerJourney() {
  const [s, setS] = useState(0);
  const steps = [
    ["Discovery and Sign-Up", "Website / Login Page", "Company discovers Recur Club via Google, referral, or partner. They sign up by entering their company name, CIN, PAN, or GSTIN. Basic info is auto-fetched from MCA.", "The company can also be added by the internal team via the Add Lead button on the Leads page."],
    ["Data Upload", "Borrower Portal - Upload Data", "Borrower connects their GST, uploads bank statements, financial documents, and KYC. AICA processes everything and generates a credit report within minutes. Documents can also be emailed and auto-captured via Magic Upload.", "The Data Pending page tracks exactly which documents are still missing."],
    ["Capital Advisory", "Internal, CapC-led", "A Capital Consultant (CapC) reviews the AICA report, understands the borrower's needs, and recommends the best debt structure. This could be Recur Swift for fast, smaller loans or Recur Scale for larger structured debt.", "CapC uses the Edit Profile feature in Debt Options to fine-tune matching based on actual discussions."],
    ["Mandate Signing", "Engagement Letter", "Borrower signs a mandate (engagement letter) formalising Recur as their debt advisor. The mandate specifies the amount sought, expected tenure, and advisory terms.", "Mandate View in the Deals tab groups all individual lender deals under a single mandate."],
    ["Lender Matching", "Debt Options - Share Mandate", "AICA matches the borrower with eligible lenders based on Investment Preferences. The DCM team shares the deal packet (AICA report plus dataroom) with shortlisted lenders.", "Each lender's Investment Preferences page defines their exact acceptance criteria."],
    ["Lender Evaluation", "Deals Page, DCM tracking", "Lenders review the deal. They might request more data (Need Info), express interest, or pass. DCM coordinates between borrower and lender, resolving queries.", "The comments thread enables real-time internal collaboration on every deal."],
    ["Offer and Negotiation", "IPA Received - Accepted", "Lender issues an In-Principle Approval (IPA) with preliminary terms. The CapC team presents this to the borrower, negotiates if needed, and gets acceptance.", "The borrower can see their offers in the Company Portal under the Offers and Deals section."],
    ["Sanction and Disbursal", "SL Received - Disbursed", "Lender issues a formal Sanction Letter with final terms. Post-signing, operational formalities are completed. Funds are disbursed to the borrower's account.", "Recur's advisory fee is collected after successful disbursal at the Fee Received stage."],
  ];
  return (<div>
    <P>This section walks through the end-to-end experience of a company working with Recur Club.</P>
    {/* Progress */}
    <div style={{ display: "flex", gap: 3, marginBottom: 24 }}>
      {steps.map((_, i) => <div key={i} onClick={() => setS(i)} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= s ? "#6D28D9" : "#e2e0dc", cursor: "pointer", transition: "background 0.2s" }} />)}
    </div>
    <div style={{ background: "#fff", border: "1px solid #e2e0dc", borderRadius: 8, padding: 24 }}>
      <Tag>Step {s + 1} of {steps.length}</Tag>
      <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#1c1b18", margin: "10px 0 4px", letterSpacing: "-0.3px" }}>{steps[s][0]}</h2>
      <div style={{ fontSize: "12.5px", color: "#8a8780", marginBottom: 16, fontFamily: "monospace" }}>{steps[s][1]}</div>
      <P>{steps[s][2]}</P>
      <Callout type="tip">{steps[s][3]}</Callout>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <button onClick={() => setS(Math.max(0, s - 1))} disabled={s === 0} style={{ padding: "8px 20px", borderRadius: 6, border: "1px solid #e2e0dc", background: "#fff", color: s === 0 ? "#c5c2bc" : "#1c1b18", cursor: s === 0 ? "default" : "pointer", fontWeight: 600, fontSize: "13px" }}>Previous</button>
        <button onClick={() => setS(Math.min(steps.length - 1, s + 1))} disabled={s === steps.length - 1} style={{ padding: "8px 20px", borderRadius: 6, border: "none", background: s === steps.length - 1 ? "#e2e0dc" : "#6D28D9", color: s === steps.length - 1 ? "#8a8780" : "#fff", cursor: s === steps.length - 1 ? "default" : "pointer", fontWeight: 600, fontSize: "13px" }}>Next</button>
      </div>
    </div>
  </div>);
}

function TeamRoles() {
  return (<div>
    <P>Understanding team roles is critical for knowing who to go to and how deals move through the system.</P>
    <Table headers={["Role", "Full Name", "Owns", "Key Responsibilities"]} rows={[
      ["CapC", "Capital Consultant", "Lead to Deal Shared", "First contact for borrowers. Reviews AICA report, advises on Swift vs Scale, creates mandates, coordinates data collection. Hands off to DCM after sharing."],
      ["DCM", "Debt Capital Markets", "Deal Shared to Fee Received", "Owns lender relationships. Shares deals, handles queries and negotiation, tracks IPA through SL to disbursal. Manages lender portfolio."],
      ["Ops", "Operations", "Data and Documents", "Manages Data Pending and Magic Upload. Tags and classifies documents, validates quality, supports CapC and DCM with data requests."],
      ["Product", "Product and Tech", "Platform and AICA", "Builds the AICA platform (React + TypeScript). Improves AI accuracy, develops features, manages eligibility engine, resolves workflow issues."],
      ["Leadership", "Co-CEOs and Leadership", "Strategy and Growth", "Sets strategy and growth targets. Manages institutional partnerships, reviews pipeline, approves large mandates, drives Tier II/III expansion."],
    ]} />
    <Callout type="info"><strong>Handoff point:</strong> The key transition happens when a deal moves from "Mandate Created" to "Deal Shared". At this point, ownership shifts from CapC (borrower-side) to DCM (lender-side). Both teams continue collaborating, but primary responsibility changes.</Callout>
  </div>);
}

function DebtProducts() {
  const [f, setF] = useState("all");
  const prods = [
    ["Recurring Revenue Financing", "Swift", "6-24 months", "SaaS/subscription businesses with predictable MRR/ARR"],
    ["Working Capital Financing", "Swift", "6-12 months", "Short-term capital for operations, inventory, payroll"],
    ["Over Draft / Cash Credit", "Swift", "12 months", "Revolving credit facility, draw and repay flexibly"],
    ["Secured Term Loan", "Scale", "3-7 years", "Backed by collateral. Lower rates, higher amounts"],
    ["Venture Debt", "Scale", "24-36 months", "For VC-backed startups. May include warrants"],
    ["Invoice Financing", "Scale", "30-120 days", "Sales/purchase invoice discounting"],
    ["Lease Financing", "Scale", "3-7 years", "Operating and finance lease for equipment and assets"],
    ["Structured Debt", "Scale", "Varies", "Custom instruments for complex capital needs"],
    ["WCDL", "Scale", "6-12 months", "Working capital demand loan at larger scale"],
    ["Bill Discounting", "Scale", "30-90 days", "Advance against bills of exchange"],
    ["Vendor Financing", "Scale", "3-6 months", "Supply chain: lender pays vendor, borrower repays"],
    ["Channel Financing", "Scale", "3-12 months", "Financing for distribution and dealer networks"],
    ["Import/Export Factoring", "Scale", "3-12 months", "Trade finance against invoices and LCs"],
    ["Loan Against Property", "Scale", "5-15 years", "Against commercial or residential property"],
    ["Drop Line Over Draft", "Scale", "5-10 years", "Overdraft with reducing limit, secured against assets"],
  ];
  const filtered = f === "all" ? prods : prods.filter(p => p[1] === f);
  return (<div>
    <P>All debt products are mapped to either Recur Swift (fast, smaller, typically unsecured) or Recur Scale (larger, structured, may be secured). Use the filters below.</P>
    <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
      {[["all", "All Products"], ["Swift", "Recur Swift"], ["Scale", "Recur Scale"]].map(([k, l]) => (
        <button key={k} onClick={() => setF(k)} style={{ padding: "7px 16px", borderRadius: 6, border: f === k ? "2px solid #6D28D9" : "1px solid #e2e0dc", background: f === k ? "#6D28D90A" : "#fff", color: f === k ? "#6D28D9" : "#4a4843", fontWeight: f === k ? 700 : 500, fontSize: "12.5px", cursor: "pointer" }}>{l}</button>
      ))}
    </div>
    <Table headers={["Product", "Suite", "Tenure", "Description"]} rows={filtered} />
  </div>);
}

function Glossary() {
  const [q, setQ] = useState("");
  const terms = [
    ["AICA", "AI Credit Analyst. Recur's proprietary AI engine that generates credit reports across 200+ parameters."],
    ["Recur Swift", "Fast-track product for debt up to INR 10 Cr. For startups with INR 5 Cr+ revenue."],
    ["Recur Scale", "Structured product for debt up to INR 250 Cr. For companies with INR 40 Cr+ revenue."],
    ["IPA", "In-Principle Approval. Preliminary approval from a lender with indicative terms."],
    ["SL", "Sanction Letter. Formal binding approval with final terms (amount, rate, tenure, covenants)."],
    ["Mandate", "Formal advisory agreement between borrower and Recur Club."],
    ["CapC", "Capital Consultant. Owns the deal from lead through to lender sharing."],
    ["DCM", "Debt Capital Markets. Owns lender relationships from deal sharing through disbursal."],
    ["DPD", "Days Past Due. Number of days a payment is overdue in credit bureau reports."],
    ["NBFC", "Non-Banking Financial Company. Examples: Ugro Capital, InCred."],
    ["AIF", "Alternative Investment Fund. Credit funds, venture debt funds. SEBI-registered."],
    ["MCA", "Ministry of Corporate Affairs. Source for company registration, filings, charges."],
    ["GSTIN", "GST Identification Number. Key data source for revenue verification."],
    ["CIN", "Corporate Identity Number. Unique ID assigned by MCA to registered companies."],
    ["Magic Upload", "Email-based document ingestion. Auto-captures, classifies, and tags documents."],
    ["Dataroom", "Secure digital folder per company for all financial and legal documents."],
    ["Investment Preferences", "Lender-defined criteria for deal matching (product type, sector, amount range)."],
    ["Green Channel", "Fast-track flag for leads or partners, bypassing certain checks."],
    ["Risk Grade", "AICA creditworthiness score. Low, Medium, High, or Severe across five dimensions."],
    ["Bureau Score", "Director credit score from Equifax or Experian. Range 300 to 900."],
    ["One Pager", "Single-page company summary generated from AICA data for lender evaluation."],
    ["GTV", "Gross Transaction Value. Total value of deals processed through the platform."],
    ["ROI", "Rate of Interest charged by the lender on a debt product."],
    ["Engagement Letter", "Formal document signed when a mandate is created. Outlines scope and fees."],
  ];
  const filtered = terms.filter(([t, d]) => t.toLowerCase().includes(q.toLowerCase()) || d.toLowerCase().includes(q.toLowerCase()));
  return (<div>
    <input type="text" placeholder="Search terms..." value={q} onChange={e => setQ(e.target.value)} style={{ width: "100%", padding: "12px 16px", borderRadius: 8, border: "1px solid #e2e0dc", background: "#fff", color: "#1c1b18", fontSize: "14px", marginBottom: 20, outline: "none", boxSizing: "border-box" }} />
    <Table headers={["Term", "Definition"]} rows={filtered.map(([t, d]) => [<strong>{t}</strong>, d])} />
    {filtered.length === 0 && <P style={{ textAlign: "center", color: "#8a8780" }}>No matching terms found.</P>}
  </div>);
}

/* -- Router -- */
function Content({ id }) {
  const map = { about: About, products: Products, ecosystem: Ecosystem, "aica-platform": AicaPlatform, "aica-report": AicaReport, admin: Admin, "deal-lifecycle": DealLifecycle, "borrower-journey": BorrowerJourney, "team-roles": TeamRoles, "debt-products": DebtProducts, glossary: Glossary };
  const C = map[id]; return C ? <C /> : null;
}

/* -- App -- */
export default function App() {
  const [active, setActive] = useState("about");
  const [sb, setSb] = useState(true);
  const [done, setDone] = useState({});
  const ref = useRef(null);
  const idx = ALL.findIndex(s => s.id === active);
  const cnt = Object.values(done).filter(Boolean).length;
  const mark = () => { setDone(d => ({ ...d, [active]: true })); if (idx < ALL.length - 1) setActive(ALL[idx + 1].id); };

  useEffect(() => { ref.current?.scrollTo({ top: 0, behavior: "smooth" }); }, [active]);

  return (
    <div style={{ fontFamily: "'Source Sans 3', 'Nunito Sans', system-ui, sans-serif", height: "100vh", display: "flex", background: "#FAFAFA", color: "#1c1b18", overflow: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      {sb && <aside style={{ width: 240, background: "#fff", borderRight: "1px solid #e2e0dc", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid #e2e0dc" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: "#6D28D9", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 13 }}>R</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "14px" }}>Recur Club</div>
              <div style={{ fontSize: "10.5px", color: "#8a8780" }}>Knowledge Base</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ flex: 1, height: 3, borderRadius: 2, background: "#e8e6e1" }}>
              <div style={{ width: `${(cnt / ALL.length) * 100}%`, height: "100%", borderRadius: 2, background: "#6D28D9", transition: "width 0.3s" }} />
            </div>
            <span style={{ fontSize: "10px", color: "#8a8780", fontWeight: 600 }}>{cnt}/{ALL.length}</span>
          </div>
        </div>
        <nav style={{ flex: 1, overflow: "auto", padding: "8px 8px" }}>
          {NAV.map(cat => (
            <div key={cat.cat} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.2, color: cat.color, padding: "4px 8px", marginBottom: 2 }}>{cat.cat}</div>
              {cat.items.map(item => (
                <button key={item.id} onClick={() => setActive(item.id)} style={{
                  width: "100%", padding: "8px 12px", fontSize: "13px", fontWeight: active === item.id ? 700 : 400,
                  color: active === item.id ? "#6D28D9" : "#4a4843", background: active === item.id ? "#6D28D908" : "transparent",
                  border: "none", borderLeft: active === item.id ? "2px solid #6D28D9" : "2px solid transparent",
                  cursor: "pointer", textAlign: "left", borderRadius: "0 6px 6px 0", display: "flex", alignItems: "center", gap: 6
                }}>
                  {done[item.id] && <span style={{ color: "#047857", fontSize: "12px" }}>&#10003;</span>}
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <a href="https://www.recurclub.com" target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "10px 16px", borderTop: "1px solid #e2e0dc", fontSize: "12px", color: "#6D28D9", textAlign: "center", textDecoration: "none", fontWeight: 600 }}>
          recurclub.com
        </a>
      </aside>}

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        {/* Header */}
        <header style={{ padding: "14px 28px", borderBottom: "1px solid #e2e0dc", background: "#fff", display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
          <button onClick={() => setSb(!sb)} style={{ background: "none", border: "1px solid #e2e0dc", borderRadius: 4, padding: "4px 8px", cursor: "pointer", fontSize: "14px", color: "#8a8780", lineHeight: 1 }}>{sb ? "\u2630" : "\u2630"}</button>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: "18px", fontWeight: 700, margin: 0, letterSpacing: "-0.3px" }}>{TITLES[active]?.[0]}</h1>
            <div style={{ fontSize: "13px", color: "#8a8780", marginTop: 2 }}>{TITLES[active]?.[1]}</div>
          </div>
          {!done[active] ? (
            <button onClick={mark} style={{ padding: "8px 20px", borderRadius: 6, border: "none", background: "#6D28D9", color: "#fff", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>Mark Complete</button>
          ) : idx < ALL.length - 1 ? (
            <button onClick={() => setActive(ALL[idx + 1].id)} style={{ padding: "8px 20px", borderRadius: 6, border: "1px solid #e2e0dc", background: "#fff", color: "#1c1b18", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>Next Section</button>
          ) : null}
        </header>

        {/* Content */}
        <div ref={ref} style={{ flex: 1, overflow: "auto" }}>
          <article style={{ maxWidth: 780, margin: "0 auto", padding: "32px 36px 48px" }}>
            <Content id={active} />
          </article>

          {/* Footer */}
          <footer style={{ borderTop: "1px solid #e2e0dc", padding: "20px 36px", background: "#fff" }}>
            <div style={{ maxWidth: 780, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <a href="https://www.recurclub.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", color: "#6D28D9", fontWeight: 600, textDecoration: "none" }}>Go to Recur Club</a>
                <a href="https://www.aicatech.in" target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", color: "#047857", fontWeight: 600, textDecoration: "none" }}>Explore AICA</a>
                <a href="https://www.recurclub.com/careers" target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", color: "#8a8780", textDecoration: "none" }}>Careers</a>
                <a href="https://www.recurclub.com/blog" target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", color: "#8a8780", textDecoration: "none" }}>Blog</a>
              </div>
              <div style={{ fontSize: "12px", color: "#8a8780" }}>&copy; 2026 Recur Club Technologies Pvt. Ltd.</div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
