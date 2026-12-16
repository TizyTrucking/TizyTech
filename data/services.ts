import type { IconKey } from "@/components/icons-3d/registry";

export type TierKey = "Starter" | "Growth" | "Enterprise";

export interface SubService { title: string; description: string; icon: IconKey }
export interface ServicePackage {
  tier: TierKey;      // generic label used on home/packages tabs
  tierNumber: 1 | 2 | 3;
  name: string;       // specific name used on service pages
  description: string;
  popular?: boolean;
}
export interface Service {
  slug: string;
  navLabel: string;   // bento card title / mega menu
  tabLabel: string;   // /packages filter tab label
  pageBadge: string;  // service page category badge
  tagline: string;    // mega-menu one-liner
  cardText: string;   // bento card description
  h1: string;         // **word** = gradient accent
  subtext: string;
  icon: IconKey;
  heroIcons: IconKey[];
  subServices: SubService[];
  packages: ServicePackage[];
  note?: string;
}

export const processSteps = [
  { n: "01", title: "Discovery & Audit", text: "We map your goals, market, and current bottlenecks, then scope exactly what you need." },
  { n: "02", title: "Custom Build & Setup", text: "We build, configure, and test everything around your requirements, with progress shared along the way." },
  { n: "03", title: "Launch, Support & Scale", text: "We go live, hand over cleanly, and stay available to support and scale what we built." },
] as const;

export const services: Service[] = [
  {
    slug: "social-media",
    navLabel: "Social Media Management & Paid Ads",
    tabLabel: "Social Media & Ads",
    pageBadge: "Full-Stack Social Media Management & Paid Ads",
    tagline: "Content, creatives & paid ads under one roof",
    cardText: "Complete account creation, content planning, graphic/video production, daily posting, and high-ROI paid ad campaigns.",
    h1: "End-to-End Social Media **Management** & Paid Ads",
    subtext: "Hand over your entire social presence to our creative and performance team. From initial account creation and brand identity to monthly content calendars, scroll-stopping reels, daily posting, and targeted paid ads. We manage everything under one roof.",
    icon: "instagram",
    heroIcons: ["instagram", "facebook", "tiktok", "linkedin", "youtube", "target", "heart"],
    subServices: [
      { title: "Complete Account Creation & Optimization", description: "Profile setup, bio copywriting, highlight covers, and cohesive visual branding across Instagram, Facebook, TikTok, LinkedIn, and YouTube.", icon: "userPlus" },
      { title: "Monthly Content Strategy & Planning", description: "Data-backed content pillars, hashtag architecture, and monthly posting calendars tailored to your audience.", icon: "calendar" },
      { title: "Graphic Design & Short-Form Video Production", description: "High-converting carousels, static creatives, and dynamic Reels/TikToks engineered for maximum retention.", icon: "clapperboard" },
      { title: "Daily Scheduling & Community Management", description: "Consistent publishing at peak engagement hours alongside active comment and DM moderation.", icon: "messages" },
      { title: "Performance Paid Ads Management", description: "Full-funnel Meta (Facebook/Instagram), TikTok, and LinkedIn ad campaigns focused on qualified leads and measurable ROAS.", icon: "target" },
    ],
    packages: [
      { tier: "Starter", tierNumber: 1, name: "Social Launch", description: "Complete account creation (up to 3 platforms), brand kit setup, 12 custom monthly posts, caption copywriting & scheduling." },
      { tier: "Growth", tierNumber: 2, name: "Growth & Paid Ads", popular: true, description: "Full management (up to 4 platforms), 20 custom graphics + 8 Reels/TikToks per month, daily posting, community management & Meta/TikTok ad campaign setup." },
      { tier: "Enterprise", tierNumber: 3, name: "Brand Domination", description: "Omnichannel daily content engine (30 posts + 15 videos/mo), multi-platform paid ad scaling, weekly analytics reporting & dedicated creative strategist." },
    ],
  },
  {
    slug: "llc-formation",
    navLabel: "US LLC & Business Formation",
    tabLabel: "US LLC Formation",
    pageBadge: "US LLC & Business Formation Services",
    tagline: "LLC, EIN, registered agent & banking support",
    cardText: "Hassle-free US LLC registration, EIN acquisition, registered agent setup, and business bank account assistance.",
    h1: "Seamless US **LLC** & Business Account Formation",
    subtext: "Launch your United States business entity legally and effortlessly from anywhere in the world. We handle state registration, federal tax IDs, registered agent compliance, and business banking setup so you can access global payment gateways and marketplaces.",
    icon: "flagShield",
    heroIcons: ["flagShield", "seal", "bank", "document", "pen"],
    subServices: [
      { title: "US LLC State Registration", description: "Name availability search, Articles of Organization filing, and official state approval (Wyoming, Delaware, Texas, Florida & more).", icon: "flag" },
      { title: "EIN (Federal Tax ID) Acquisition", description: "Direct IRS EIN registration required for US banking, Stripe, Amazon, and tax compliance.", icon: "seal" },
      { title: "Registered Agent & US Mailing Address", description: "Reliable registered agent representation and official business address handling for legal correspondence.", icon: "mail" },
      { title: "US Business Bank Account Setup Support", description: "Step-by-step onboarding assistance for US digital business banking (Mercury, Relay, Wise Business) and payment processors.", icon: "bank" },
      { title: "Operating Agreement & Compliance Guidance", description: "Custom single-member or multi-member Operating Agreement plus annual compliance reminders.", icon: "fileCheck" },
    ],
    packages: [
      { tier: "Starter", tierNumber: 1, name: "LLC Foundation", description: "US LLC state filing, name check, Articles of Organization & digital document delivery." },
      { tier: "Growth", tierNumber: 2, name: "Complete Business Launch", popular: true, description: "LLC state registration, IRS EIN acquisition, 1-year Registered Agent service, US business address & custom Operating Agreement." },
      { tier: "Enterprise", tierNumber: 3, name: "Global Founder Suite", description: "Complete LLC + EIN + Registered Agent + guided US business bank account & Stripe/payment gateway setup support." },
    ],
  },
  {
    slug: "web-development",
    navLabel: "Modern 2D/3D Web Design & Dev",
    tabLabel: "2D/3D Web Dev",
    pageBadge: "Modern 2D/3D Web Design & Development",
    tagline: "Animated, frosted-glass sites that convert",
    cardText: "Trendy 2D/3D animated sites, landing pages, multi-page corporate sites, blogs, e-commerce, and custom-coded platforms.",
    h1: "Trendy 2D/3D **Animated** & Custom Websites",
    subtext: "Stand out with ultra-modern, high-converting websites featuring frosted glass aesthetics, smooth 2D/3D motion animations, and bespoke functionality engineered specifically around your business requirements.",
    icon: "browser",
    heroIcons: ["browser", "code", "cube", "palette", "devices"],
    subServices: [
      { title: "Single-Page & High-Converting Landing Pages", description: "Fast, persuasive landing pages built for ad campaigns, product launches, and lead capture.", icon: "rocket" },
      { title: "Multi-Page Corporate & Agency Websites", description: "Structured, SEO-ready multi-page websites with cohesive brand storytelling and interactive UI.", icon: "layout" },
      { title: "Trendy 2D/3D Motion & Interactive Websites", description: "Scroll-driven 3D visuals, spatial glassmorphism, micro-interactions, and smooth GSAP/WebGL animations.", icon: "cube" },
      { title: "Custom E-Commerce Storefronts", description: "High-speed online stores with custom product filtering, secure checkout flows, and inventory management.", icon: "cart" },
      { title: "Blogs & Bespoke Custom-Feature Portals", description: "Custom dashboards, booking engines, calculators, and tailored functionality built to your exact specifications.", icon: "code" },
    ],
    packages: [
      { tier: "Starter", tierNumber: 1, name: "Sleek Single-Page / Landing Site", description: "Custom modern UI/UX, responsive mobile design, smooth 2D animations, WhatsApp/lead form integration & speed optimization." },
      { tier: "Growth", tierNumber: 2, name: "Modern 2D/3D Multi-Page Website", popular: true, description: "Up to 7 custom pages, frosted glassmorphism design, interactive 2D/3D motion elements, SEO setup & CMS/blog integration." },
      { tier: "Enterprise", tierNumber: 3, name: "Custom Web Platform / E-Commerce", description: "Full-stack custom functionality, advanced scroll-driven 3D animations, custom e-commerce or client portal features & priority technical support." },
    ],
  },
  {
    slug: "software-extensions",
    navLabel: "Custom Software, Apps & Extensions",
    tabLabel: "Software & Extensions",
    pageBadge: "Custom Software, App & Browser Extension Development",
    tagline: "CRMs, apps & Chrome/Edge extensions",
    cardText: "Tailored business CRMs, mobile/web apps, and lightweight Chrome/Edge browser extensions built for your workflow.",
    h1: "Custom Software, **Apps** & Browser Extensions",
    subtext: "Off-the-shelf tools rarely fit unique business workflows. We design and develop custom CRMs, web/mobile applications, and lightweight browser extensions tailored to streamline your daily operations.",
    icon: "puzzle",
    heroIcons: ["puzzle", "phone", "chart", "cloud", "gear"],
    subServices: [
      { title: "Custom Browser Extensions (Chrome / Edge)", description: "Simple and advanced extensions for one-click data capture, autofill workflows, DOM helpers, and productivity boosts.", icon: "puzzle" },
      { title: "Custom Business CRM Development", description: "Tailored lead, pipeline, client, and team management CRMs built without bloated unnecessary features.", icon: "chart" },
      { title: "Web & Mobile Application Development", description: "Cross-platform mobile apps and scalable SaaS/internal web applications with clean, intuitive interfaces.", icon: "phone" },
      { title: "Third-Party API & Webhook Integrations", description: "Seamless connections between your website, WhatsApp, spreadsheets, CRMs, and payment tools.", icon: "plug" },
    ],
    packages: [
      { tier: "Starter", tierNumber: 1, name: "Custom Browser Extension", description: "Purpose-built Chrome/Edge extension solving a specific repetitive browser task, complete with clean popup UI and installation guide." },
      { tier: "Growth", tierNumber: 2, name: "Custom Business CRM / MVP App", popular: true, description: "Tailored internal CRM or web/mobile MVP with role-based access, database architecture & API integrations." },
      { tier: "Enterprise", tierNumber: 3, name: "Full-Scale Custom Software Suite", description: "End-to-end enterprise software or SaaS application with custom dashboards, automation modules & ongoing maintenance." },
    ],
  },
  {
    slug: "automation-scraping",
    navLabel: "Business Automation & Web Scraping",
    tabLabel: "Automation & Scraping",
    pageBadge: "Business Automation & Custom Web Scraping",
    tagline: "Scrapers and workflows that remove manual work",
    cardText: "Custom data scrapers and automated daily workflows designed to eliminate repetitive manual operations.",
    h1: "Intelligent Business **Automation** & Web Scraping",
    subtext: "Stop wasting hours on repetitive copy-pasting and manual research. We build custom web scrapers and simple, reliable business automations tailored directly to your daily operational problems.",
    icon: "bot",
    heroIcons: ["bot", "magnet", "sheet", "bolt", "gears"],
    subServices: [
      { title: "Custom Web Scrapers & Data Extractors", description: "Tailored scrapers built to extract structured business listings, product catalogs, pricing, and public records into clean Excel/CSV/JSON.", icon: "magnet" },
      { title: "Daily Repetitive Task Automation", description: "Automated workflows that handle file processing, email triggers, data entry, and cross-app updates automatically.", icon: "workflow" },
      { title: "Automated Reporting & Data Cleaning Pipelines", description: "Deduplication, formatting, and scheduled report generation delivered straight to your inbox or dashboard.", icon: "broom" },
      { title: "Problem-Specific Business Bots", description: "Custom scripts and desktop/cloud utilities engineered around the exact operational bottleneck your team faces.", icon: "bot" },
    ],
    packages: [
      { tier: "Starter", tierNumber: 1, name: "Custom Single-Target Scraper / Script", description: "Bespoke scraper or automation script built for one specific website or daily task, delivering clean Excel/CSV output." },
      { tier: "Growth", tierNumber: 2, name: "Multi-Step Workflow Automation", popular: true, description: "End-to-end automation connecting multiple tools/sources, automated data cleaning, scheduling & user-friendly controls." },
      { tier: "Enterprise", tierNumber: 3, name: "Enterprise Scraping & Data Pipeline", description: "High-volume multi-source extraction architecture with proxy rotation, automated database/CRM sync & continuous support." },
    ],
  },
  {
    slug: "ecommerce-management",
    navLabel: "E-Commerce Setup & Account Health",
    tabLabel: "E-Commerce & Health",
    pageBadge: "E-Commerce Store Setup, Account Health & Partnership",
    tagline: "Store creation, health protection & partnerships",
    cardText: "Amazon, Walmart, eBay, Etsy, Shopify & TikTok Shop creation, violation support, and managed partnership accounts.",
    h1: "Multi-Platform **E-Commerce** Setup & Account Health",
    subtext: "Launch and protect your e-commerce stores across Amazon, Walmart, eBay, Etsy, Shopify, and TikTok Shop. Whether you want us to build and safeguard your own account or partner with us using an agency-managed account on a monthly or percentage basis. We have you covered.",
    icon: "amazon",
    heroIcons: ["amazon", "shopify", "walmart", "ebay", "etsy", "tiktokShop", "healthShield", "cart"],
    // TODO(pre-launch review): Amazon/Walmart/eBay policies restrict account sharing/renting.
    // Copy below is kept verbatim per brief; have the "Managed Partnership" wording reviewed before launch.
    subServices: [
      { title: "Multi-Platform Store Creation & Onboarding", description: "Compliant account registration and storefront setup on Amazon, Walmart, eBay, Etsy, Shopify, and TikTok Shop.", icon: "shopify" },
      { title: "Account Health Monitoring & Violation Support", description: "Proactive policy compliance checks, listing issue resolution, and dedicated support if any account health warning or violation occurs.", icon: "healthShield" },
      { title: "Client-Owned Account Setup & Support Model", description: "We create and configure your store in your name and stay on standby to resolve health or policy issues whenever needed.", icon: "walmart" },
      { title: "Managed Partnership Accounts (Monthly / Revenue-Share)", description: "Need a ready-to-operate store infrastructure? Partner with us on a monthly fee or percentage-share basis where we provide/maintain the account health while you operate and scale sales.", icon: "etsy" },
    ],
    packages: [
      { tier: "Starter", tierNumber: 1, name: "Store Creation & Launch", description: "Compliant account setup and verification on your chosen platform (Amazon, Walmart, eBay, Etsy, Shopify, or TikTok Shop)." },
      { tier: "Growth", tierNumber: 2, name: "Account Setup + Health Protection", popular: true, description: "Complete store creation plus ongoing account health monitoring, policy compliance audits & violation resolution support." },
      { tier: "Enterprise", tierNumber: 3, name: "Managed Account Partnership (Monthly / % Share)", description: "Agency-backed store infrastructure with continuous health & compliance management on a flexible monthly or revenue-share partnership." },
    ],
  },
  {
    slug: "lead-generation",
    navLabel: "Targeted B2B & B2C Lead Generation",
    tabLabel: "B2B/B2C Leads",
    pageBadge: "Targeted B2B & B2C Lead Generation",
    tagline: "Verified, persona-matched leads worldwide",
    cardText: "Verified, persona-matched high-paying leads across the US, UK, Canada, UAE, and global markets.",
    h1: "Hyper-Targeted B2B & B2C **Lead** Generation",
    subtext: "Fuel your outreach with verified, high-paying prospects across the US, UK, Canada, UAE, and global markets, curated strictly according to your ideal buyer persona and industry.",
    icon: "radar",
    heroIcons: ["radar", "geoPin", "idCard", "funnel", "search"],
    subServices: [
      { title: "Buyer Persona & ICP Research", description: "Pinpointing exact job titles, company sizes, industries, and geographic markets most likely to buy from you.", icon: "search" },
      { title: "High-Paying B2B Decision-Maker Lists", description: "Direct contact data for Founders, CEOs, Owners, Directors, and Procurement Managers.", icon: "idCard" },
      { title: "Targeted B2C Consumer Lead Lists", description: "Segmented consumer datasets aligned with specific demographics, interests, and regional targeting.", icon: "users" },
      { title: "US, UK, Canada & Global Geo-Targeting", description: "Specialized international lead extraction built for cold email, LinkedIn outreach, and telemarketing teams.", icon: "globe" },
      { title: "Multi-Step Verification & Enrichment", description: "Bounce-checked emails, verified phone numbers, company websites, and LinkedIn profile URLs delivered in clean CSV/Excel format.", icon: "mailCheck" },
    ],
    packages: [
      { tier: "Starter", tierNumber: 1, name: "Persona Starter List", description: "Custom-built, verified B2B or B2C lead batch tailored to 1 target industry and region (US, UK, Canada, UAE, or Global)." },
      { tier: "Growth", tierNumber: 2, name: "International Growth Pipeline", popular: true, description: "Multi-segment decision-maker dataset with verified emails, phone numbers, company insights & LinkedIn URLs." },
      { tier: "Enterprise", tierNumber: 3, name: "Dedicated Monthly Lead Engine", description: "Ongoing weekly/monthly delivery of fresh, custom-scraped and verified high-intent leads matched to your evolving campaigns." },
    ],
    note: "Lead data is compiled from publicly available business sources. You remain responsible for lawful outreach under the rules that apply to your campaign, including GDPR/UK-GDPR, CAN-SPAM, CASL, and local telemarketing regulations.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
