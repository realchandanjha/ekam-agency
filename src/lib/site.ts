import {
  Zap,
  Clock,
  PhoneOff,
  Inbox,
  Users,
  Building2,
  Workflow,
  Bot,
  MessageSquare,
  PhoneCall,
  CalendarCheck,
  Database,
  Repeat,
  Plug,
  BrainCircuit,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Target,
  Gauge,
  Headset,
  Home,
  Crown,
  Briefcase,
  KeyRound,
  Rocket,
  Search,
  Hammer,
  RefreshCw,
  BellRing,
  Calendar,
  Mail,
  Send,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Core site config                                                          */
/* -------------------------------------------------------------------------- */
export const SITE = {
  name: "EKAM",
  legalName: "EKAM",
  domain: "ekam.agency",
  url: "https://ekam.agency",
  tagline: "The AI workforce for real estate.",
  description:
    "EKAM builds custom AI systems that qualify leads, follow up in seconds, book appointments, and run your back office 24/7 — so real estate teams grow without hiring more people.",
  email: "hello@ekam.agency",
  // Primary in-page conversion target (the contact form).
  bookingAnchor: "#book",
  // External scheduler. Replace with your real Calendly/scheduling link.
  calendarUrl: "https://calendly.com/ekam-agency/strategy-call",
  countries: ["United States", "Canada", "United Kingdom", "Australia"],
  primaryCta: "Book a Free Automation Strategy Call",
} as const;

export const NAV_LINKS = [
  { label: "Solutions", href: "#solutions" },
  { label: "How it works", href: "#how" },
  { label: "Industries", href: "#industries" },
  { label: "ROI", href: "#roi" },
  { label: "FAQ", href: "#faq" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Trust / integrations (honest: these are tools we build on, not clients)   */
/* -------------------------------------------------------------------------- */
export const INTEGRATIONS = [
  "OpenAI",
  "Claude",
  "GoHighLevel",
  "HubSpot",
  "Salesforce",
  "Twilio",
  "Make.com",
  "Zapier",
  "n8n",
  "Calendly",
] as const;

export const STAT_BADGES = [
  { value: "<30s", label: "Lead response time" },
  { value: "24/7", label: "Always on" },
  { value: "100%", label: "Leads followed up" },
  { value: "20+", label: "Tools connected" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Pain points                                                               */
/* -------------------------------------------------------------------------- */
export type Item = { icon: LucideIcon; title: string; description: string };

export const PAIN_POINTS: Item[] = [
  {
    icon: Clock,
    title: "Leads go cold before you reply",
    description:
      "The first agent to respond usually wins the deal. When a lead waits hours for a reply, they've already booked with someone else.",
  },
  {
    icon: Repeat,
    title: "Follow-up falls through the cracks",
    description:
      "Most deals need 5–8 touches. Manual follow-up across calls, texts, and email is impossible to keep up at scale — so leads quietly slip away.",
  },
  {
    icon: PhoneOff,
    title: "After-hours inquiries go unanswered",
    description:
      "Buyers and sellers reach out nights and weekends. Without coverage, every after-hours lead is a missed listing or showing.",
  },
  {
    icon: Inbox,
    title: "Your CRM is always out of date",
    description:
      "Notes never logged, stages never moved, tasks forgotten. A messy pipeline means lost deals and zero visibility into what's working.",
  },
  {
    icon: Headset,
    title: "Admin eats your selling hours",
    description:
      "Qualifying, scheduling, reminders, data entry — hours every day on work that doesn't close deals or earn commission.",
  },
  {
    icon: Users,
    title: "Hiring more people is slow and costly",
    description:
      "Assistants are expensive, take months to train, and still can't cover 24/7. Headcount shouldn't be the only way to grow.",
  },
];

/* -------------------------------------------------------------------------- */
/*  AI Solutions                                                              */
/* -------------------------------------------------------------------------- */
export type Solution = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    icon: Target,
    title: "AI Lead Qualification",
    description:
      "Every inquiry is engaged, scored, and routed the moment it lands. Hot buyers reach you first; the rest are nurtured automatically.",
    tags: ["Instant scoring", "Smart routing", "Budget & timeline capture"],
  },
  {
    icon: Send,
    title: "Instant Multi-Channel Follow-up",
    description:
      "Replies in seconds and keeps the conversation going across SMS, email, and WhatsApp until the lead books or opts out.",
    tags: ["SMS", "Email", "WhatsApp", "Sequences"],
  },
  {
    icon: PhoneCall,
    title: "AI Voice & Chat Agents",
    description:
      "Human-like agents answer calls and website chats around the clock — qualifying, answering questions, and booking on the spot.",
    tags: ["Voice agent", "Website chat", "24/7 coverage"],
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking",
    description:
      "Qualified leads are booked straight into your calendar with reminders and no-show rescue — no back-and-forth, no empty slots.",
    tags: ["Calendar sync", "Reminders", "No-show recovery"],
  },
  {
    icon: Database,
    title: "CRM & Pipeline Automation",
    description:
      "Records created, notes logged, stages advanced, tasks assigned. Your pipeline stays clean and current without anyone touching it.",
    tags: ["Auto data entry", "Stage moves", "Task automation"],
  },
  {
    icon: Workflow,
    title: "Back-Office & Workflow Automation",
    description:
      "Reactivation campaigns, handoffs, reporting, and repetitive admin — wired into one system that runs your operations on autopilot.",
    tags: ["Reactivation", "Reporting", "Custom workflows"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Benefits                                                                  */
/* -------------------------------------------------------------------------- */
export const BENEFITS: Item[] = [
  {
    icon: Zap,
    title: "Respond in seconds, not hours",
    description:
      "Be the first agent every lead hears from — automatically, day or night.",
  },
  {
    icon: ShieldCheck,
    title: "Never miss another lead",
    description:
      "Every inquiry is captured, answered, and followed up. Nothing slips through.",
  },
  {
    icon: Clock,
    title: "Win back 15+ hours a week",
    description:
      "Hand the qualifying, scheduling, and data entry to AI and get back to selling.",
  },
  {
    icon: TrendingUp,
    title: "Book more appointments",
    description:
      "More conversations, faster, means a fuller calendar and more closings.",
  },
  {
    icon: Users,
    title: "Grow without new headcount",
    description:
      "Scale your output without the cost, delay, and overhead of hiring.",
  },
  {
    icon: Gauge,
    title: "A pipeline you can trust",
    description:
      "Clean, current CRM data and clear reporting on what's actually working.",
  },
];

/* -------------------------------------------------------------------------- */
/*  How it works                                                              */
/* -------------------------------------------------------------------------- */
export type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string[];
};

export const STEPS: Step[] = [
  {
    icon: Search,
    title: "Audit & map",
    description:
      "We map where leads leak, where hours are lost, and which workflows to automate first for the fastest ROI.",
    detail: ["Lead-flow & response audit", "Tool & CRM review", "Prioritized automation roadmap"],
  },
  {
    icon: Hammer,
    title: "Build & integrate",
    description:
      "We build your custom AI systems and connect them to the tools you already use — done-for-you, with nothing to figure out.",
    detail: ["Custom AI agents & workflows", "CRM, calendar & channel setup", "Tested end-to-end before launch"],
  },
  {
    icon: RefreshCw,
    title: "Launch & optimize",
    description:
      "Your AI workforce goes live and we keep tuning it — improving response, booking, and conversion month after month.",
    detail: ["Go-live & monitoring", "Ongoing optimization", "Clear performance reporting"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Why EKAM                                                                  */
/* -------------------------------------------------------------------------- */
export const WHY_EKAM: Item[] = [
  {
    icon: BrainCircuit,
    title: "We build systems, not campaigns",
    description:
      "EKAM isn't a marketing agency. We engineer AI systems that run your operations — not ads that need babysitting.",
  },
  {
    icon: Home,
    title: "Built for real estate",
    description:
      "Speed-to-lead, showings, reactivation, no-shows. We know how deals are actually won and lost in this industry.",
  },
  {
    icon: Plug,
    title: "Custom to your stack",
    description:
      "We work with your CRM and tools — GoHighLevel, HubSpot, Salesforce, Twilio, and more. No rip-and-replace.",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    description:
      "Your data, your accounts, your workflows. Full transparency and a clean handoff — no lock-in games.",
  },
  {
    icon: Bot,
    title: "Done-for-you",
    description:
      "We design, build, integrate, and maintain the whole system. You get the results without the busywork.",
  },
  {
    icon: TrendingUp,
    title: "ROI-focused",
    description:
      "We start with the workflows that pay back fastest and measure impact in booked calls and recovered hours.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Industries                                                                */
/* -------------------------------------------------------------------------- */
export type Industry = { icon: LucideIcon; title: string; description: string };

export const INDUSTRIES: Industry[] = [
  {
    icon: Users,
    title: "Solo & Growing Agents",
    description:
      "Cover every lead 24/7 and reclaim selling hours — without hiring an assistant.",
  },
  {
    icon: Building2,
    title: "Real Estate Teams",
    description:
      "Instant, consistent follow-up and clean routing so no lead falls between team members.",
  },
  {
    icon: Briefcase,
    title: "Brokerages",
    description:
      "Standardize speed-to-lead and pipeline hygiene across every agent and office.",
  },
  {
    icon: KeyRound,
    title: "Property Management",
    description:
      "Automate tenant inquiries, scheduling, and routine back-office requests end-to-end.",
  },
  {
    icon: Crown,
    title: "Luxury Realtors",
    description:
      "White-glove, on-brand responses that qualify high-value clients instantly and discreetly.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Automation examples                                                       */
/* -------------------------------------------------------------------------- */
export type Example = {
  icon: LucideIcon;
  title: string;
  description: string;
  trigger: string;
  action: string;
};

export const AUTOMATION_EXAMPLES: Example[] = [
  {
    icon: Zap,
    title: "Speed-to-lead",
    description:
      "A new lead hits your CRM and gets a personal reply in under 30 seconds, any hour.",
    trigger: "New lead from portal or ad",
    action: "Instant text + email, qualify, book",
  },
  {
    icon: RefreshCw,
    title: "Database reactivation",
    description:
      "Wake up old and cold leads with AI conversations that surface ready-to-move buyers.",
    trigger: "Aged or dormant contacts",
    action: "Re-engage → qualify → route hot leads",
  },
  {
    icon: BellRing,
    title: "No-show rescue",
    description:
      "Missed appointments are automatically followed up and rebooked before they're lost.",
    trigger: "Appointment missed",
    action: "Reminder sequence + rebooking",
  },
  {
    icon: MessageSquare,
    title: "Listing inquiry handler",
    description:
      "Every 'is this still available?' is answered instantly with details and a showing offer.",
    trigger: "Inquiry on a listing",
    action: "Answer + qualify + offer showing",
  },
  {
    icon: Headset,
    title: "After-hours receptionist",
    description:
      "Calls and chats outside business hours are handled, qualified, and booked — never missed.",
    trigger: "Call or chat after hours",
    action: "AI agent answers + books",
  },
  {
    icon: Sparkles,
    title: "Review & referral engine",
    description:
      "After a close, automatically request reviews and nurture referrals on autopilot.",
    trigger: "Deal marked won",
    action: "Review ask + referral nurture",
  },
];

/* -------------------------------------------------------------------------- */
/*  Before / After                                                            */
/* -------------------------------------------------------------------------- */
export const BEFORE_AFTER: { label: string; before: string; after: string }[] = [
  {
    label: "Lead response time",
    before: "Hours — or never",
    after: "Under 30 seconds, 24/7",
  },
  {
    label: "Follow-up",
    before: "Forgotten after 1–2 tries",
    after: "Persistent until they book or opt out",
  },
  {
    label: "After-hours leads",
    before: "Missed",
    after: "Answered & booked automatically",
  },
  {
    label: "CRM data",
    before: "Stale and incomplete",
    after: "Updated in real time, hands-free",
  },
  {
    label: "Admin hours / week",
    before: "15+ hours lost",
    after: "Reclaimed for selling",
  },
  {
    label: "Scaling",
    before: "Hire, train, repeat",
    after: "Add AI capacity instantly",
  },
];

/* -------------------------------------------------------------------------- */
/*  ROI calculator defaults                                                   */
/* -------------------------------------------------------------------------- */
export const ROI_DEFAULTS = {
  leadsPerMonth: 100,
  avgCommission: 9000, // per closed deal
  currentConversionPct: 2, // % of leads that close today
  // Modeled lift from instant response + relentless follow-up.
  // Conservative: speed-to-lead and consistent follow-up materially increase
  // contact and conversion rates. Used only as an estimate in the UI.
  improvedConversionPct: 3,
  hoursPerWeekSaved: 15,
  hourlyValue: 50,
} as const;

/* -------------------------------------------------------------------------- */
/*  Testimonials                                                              */
/*  ⚠️  PLACEHOLDER / SAMPLE CONTENT — replace with real, verifiable client    */
/*  testimonials before launch. Do not publish fabricated social proof.       */
/* -------------------------------------------------------------------------- */
export const TESTIMONIALS_ARE_SAMPLES = true;

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  location: string;
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Sample testimonial — replace before launch. Describes how instant follow-up turned missed leads into booked showings within the first month.",
    name: "Client Name",
    role: "Team Lead, Real Estate Team",
    location: "Austin, TX",
    initials: "CN",
  },
  {
    quote:
      "Sample testimonial — replace before launch. Highlights reclaimed admin hours and a cleaner pipeline after going live with EKAM.",
    name: "Client Name",
    role: "Broker / Owner",
    location: "Toronto, ON",
    initials: "CN",
  },
  {
    quote:
      "Sample testimonial — replace before launch. Notes after-hours coverage capturing leads competitors never even saw.",
    name: "Client Name",
    role: "Luxury Realtor",
    location: "London, UK",
    initials: "CN",
  },
  {
    quote:
      "Sample testimonial — replace before launch. Describes database reactivation surfacing ready-to-move buyers from old contacts.",
    name: "Client Name",
    role: "Agent",
    location: "Sydney, AU",
    initials: "CN",
  },
];

/* -------------------------------------------------------------------------- */
/*  FAQ                                                                       */
/* -------------------------------------------------------------------------- */
export const FAQS: { q: string; a: string }[] = [
  {
    q: "What exactly does EKAM build?",
    a: "Custom AI systems for your real estate business: AI agents and automations that qualify leads, follow up instantly across SMS, email and WhatsApp, answer calls and chats, book appointments, and keep your CRM updated. We design, build, integrate, and maintain the whole system for you.",
  },
  {
    q: "How is this different from a marketing agency?",
    a: "We don't run ads or post content. EKAM is a systems and automation company — we build the operational backbone that handles your leads and back office 24/7. Many clients use us alongside whatever lead generation they already have.",
  },
  {
    q: "Will it work with my CRM and tools?",
    a: "Yes. We build around your existing stack — GoHighLevel, HubSpot, Salesforce, Twilio, Calendly and more — using tools like Make, Zapier, n8n, OpenAI and Claude. No rip-and-replace required.",
  },
  {
    q: "How long until it's live?",
    a: "Most core systems — speed-to-lead, follow-up, booking and CRM automation — go live within a few weeks. On your strategy call we'll map a realistic timeline based on your tools and priorities.",
  },
  {
    q: "Do the AI agents sound robotic?",
    a: "No. Conversations are designed to be natural, on-brand, and tuned to how your buyers and sellers actually talk. You approve the tone and messaging, and there are always clear handoffs to a human when needed.",
  },
  {
    q: "Is it compliant?",
    a: "We build with compliance in mind for each market — including consent, opt-outs, and messaging best practices (such as TCPA and A2P 10DLC in the US, CASL in Canada, and GDPR in the UK). We'll walk through specifics for your situation on the call.",
  },
  {
    q: "Who owns the system and data?",
    a: "You do. The accounts, data, and workflows are yours. We build transparently and provide a clean handoff — no lock-in.",
  },
  {
    q: "What does it cost?",
    a: "It depends on which workflows you automate and the size of your operation. The strategy call is free, with no obligation — you'll leave with a clear plan and pricing whether or not we work together.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */
export const FOOTER_LINKS = {
  Product: [
    { label: "Solutions", href: "#solutions" },
    { label: "How it works", href: "#how" },
    { label: "Automation examples", href: "#examples" },
    { label: "ROI calculator", href: "#roi" },
  ],
  Company: [
    { label: "Industries", href: "#industries" },
    { label: "Why EKAM", href: "#why" },
    { label: "FAQ", href: "#faq" },
    { label: "Book a call", href: "#book" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;

export const CONTACT_FIELDS = {
  crmOptions: [
    "GoHighLevel",
    "HubSpot",
    "Salesforce",
    "Follow Up Boss",
    "kvCORE / BoldTrail",
    "Other",
    "No CRM yet",
  ],
  leadVolumeOptions: [
    "Under 50 / month",
    "50–150 / month",
    "150–500 / month",
    "500+ / month",
  ],
} as const;

export { Calendar, Mail, Rocket };
