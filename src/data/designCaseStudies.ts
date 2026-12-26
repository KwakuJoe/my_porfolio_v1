import type { CaseStudyGalleryItem, CaseStudyHighlight } from "@/data/caseStudies";

export interface DesignScreen {
  src: string;
  label: string;
  device: "mobile" | "desktop";
}

export interface DesignFlow {
  title: string;
  description: string;
  points: string[];
  screens: DesignScreen[];
}

export interface DesignSwatch {
  hex: string;
  /** Text colour that reads on this swatch. */
  ink: string;
}

export interface DesignFact {
  label: string;
  value: string;
}

export interface DesignCaseStudy {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  statusLabel: string;
  banner: string;
  cardImage: string;
  cardDescription: string;
  /** Public URL of the live product, if any. */
  liveUrl?: string;
  tags: { icon: string; label: string }[];
  facts: DesignFact[];
  overview: {
    problem: string;
    solution: string;
  };
  highlights: CaseStudyHighlight[];
  flows: DesignFlow[];
  palette: DesignSwatch[];
  paletteNote: string;
  gallery: CaseStudyGalleryItem[];
}

const D = "/images/design/dwellys";
const P = "/images/design/paybills";
const C = "/images/design/chamber";
const S = "/images/design/sealam";

export const designCaseStudies: DesignCaseStudy[] = [
  {
    slug: "dwellys",
    name: "Dwellys",
    tagline: "Product design for a Ghanaian property platform that sells homes with video tours instead of photos",
    category: "Product Design",
    year: "2026",
    statusLabel: "Client project",
    banner: `${D}/dwellys-hero.webp`,
    cardImage: `${D}/listings.webp`,
    cardDescription:
      "End-to-end UI/UX for a video-first property listing platform: discovery and search for renters, plus listing, verification, video upload, property management and billing for owners. 14 flows across web and mobile.",
    tags: [
      { icon: "solar:figma-bold", label: "Figma" },
      { icon: "mdi:monitor-cellphone", label: "Web & Mobile" },
      { icon: "mdi:sitemap-outline", label: "User Flows" },
      { icon: "mdi:palette-outline", label: "Visual Design" },
    ],
    facts: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Client", value: "Dwellys (startup)" },
      { label: "Platforms", value: "Responsive web, mobile" },
      { label: "Tool", value: "Figma" },
      { label: "Scope", value: "14 user flows" },
      { label: "Users", value: "Renters, buyers, owners, agencies" },
    ],
    overview: {
      problem:
        "A few photos rarely show what a property is really like, so renters and buyers end up calling agents or visiting in person just to judge a place. Dwellys set out to be Ghana's video property listing platform, where owners showcase homes, offices and land to a global audience with video tours.",
      solution:
        "I designed the whole product in Figma: the public side where people discover and filter properties and watch video tours, and the owner side where they list a property, verify their identity, upload interior and exterior videos, manage listings, boost them and pay for a plan. Every flow was designed for both desktop and mobile on one shared visual language.",
    },
    highlights: [
      { icon: "mdi:play-circle-outline", title: "Video-first Listings", description: "Every property leads with a video tour, not a photo grid." },
      { icon: "mdi:filter-variant", title: "Smart Search", description: "Location, property type and rent or buy in one filter sheet." },
      { icon: "mdi:format-list-numbered", title: "Guided Listing", description: "A three-step flow that tells owners what's coming." },
      { icon: "mdi:shield-check-outline", title: "Owner Verification", description: "A KYC flow that builds trust before a listing goes live." },
      { icon: "mdi:credit-card-outline", title: "Plans & Billing", description: "Clear tiers with limits spelled out in numbers." },
    ],
    flows: [
      {
        title: "Discovery built around the video tour",
        description:
          "Renters land on a property page where the video tour is the first thing they see, with room thumbnails underneath, then the facts that matter.",
        points: [
          "The video player sits above the fold, with scene thumbnails to jump between rooms.",
          "Bedrooms, bathrooms, size and availability show as quick icons before the description.",
          "An advanced filter in a single sheet: location, property type, rent or buy.",
          "Price and \"Request a tour\" stay pinned at the bottom on mobile.",
        ],
        screens: [
          { src: `${D}/property-mobile.webp`, label: "Property detail with video tour", device: "mobile" },
          { src: `${D}/filter-mobile.webp`, label: "Advanced filter", device: "mobile" },
        ],
      },
      {
        title: "Listing a property in three clear steps",
        description: "Listing is where owners drop off, so the flow starts by telling them exactly what's coming.",
        points: [
          "A short intro sheet sets expectations: property details, amenities, then video.",
          "Each step is numbered, explained in a sentence and started with one button.",
          "Support email and phone are visible before they begin, not hidden in a menu.",
        ],
        screens: [
          { src: `${D}/list-steps-mobile.webp`, label: "Simple steps to list a property", device: "mobile" },
        ],
      },
      {
        title: "Video upload that guides the shoot",
        description: "Video quality decides whether a listing is approved, so the upload step teaches as it goes.",
        points: [
          "Split into interior videos, exterior videos, then review and submit.",
          "Filming tips in plain words: steady movement, good light, show kitchens and bathrooms.",
          "A summary of the property draft stays on the left, so owners never lose context.",
          "Upload progress, file size and format for every clip, with cancel and delete.",
        ],
        screens: [{ src: `${D}/video-upload.webp`, label: "Upload property videos", device: "desktop" }],
      },
      {
        title: "An owner dashboard that points to the next step",
        description: "Owners manage every listing from one place, and the dashboard nudges them through the steps that build trust.",
        points: [
          "A grid of listings with video thumbnails, status, price and quick actions.",
          "An identity-verification prompt sits at the top until KYC is done.",
          "Upcoming tours, inquiries and recent listings each get their own card with a clear empty state.",
        ],
        screens: [{ src: `${D}/owner-dashboard.webp`, label: "Owner dashboard with verification prompt", device: "desktop" }],
      },
      {
        title: "Plans that are easy to compare",
        description: "Three tiers in one row, the current plan clearly badged, and the enterprise card spelling out exactly what extra you get.",
        points: [
          "Free, Lower Tier and Enterprise side by side with large prices.",
          "Limits written as concrete numbers: listings per month, minutes of video per listing.",
          "Billing split into Plan and Credit balance tabs.",
        ],
        screens: [{ src: `${D}/plans.webp`, label: "Plans and billing", device: "desktop" }],
      },
    ],
    palette: [
      { hex: "#F2F3AE", ink: "#020122" },
      { hex: "#EDD382", ink: "#020122" },
      { hex: "#FC9E4F", ink: "#020122" },
      { hex: "#F4442E", ink: "#FFFFFF" },
      { hex: "#020122", ink: "#FFFFFF" },
    ],
    paletteNote:
      "A bold red for actions and brand moments, deep navy for text, and warm yellows and orange for highlights. Rounded cards, generous white space and one consistent button style keep 14 flows feeling like one product.",
    gallery: [
      { src: `${D}/landing.webp`, label: "Landing page" },
      { src: `${D}/listings.webp`, label: "Listings dashboard" },
      { src: `${D}/owner-dashboard.webp`, label: "Owner dashboard" },
      { src: `${D}/video-upload.webp`, label: "Video upload" },
      { src: `${D}/plans.webp`, label: "Plans" },
      { src: `${D}/property-mobile.webp`, label: "Property detail (mobile)" },
      { src: `${D}/list-steps-mobile.webp`, label: "Listing steps (mobile)" },
    ],
  },
  {
    slug: "paybills-africa",
    name: "PayBills Africa",
    tagline: "A concept redesign of a cross-border bill payment platform: airtime, electricity, TV and school fees in a few taps",
    category: "Product Design",
    year: "2024",
    statusLabel: "Concept",
    banner: `${P}/hero.webp`,
    cardImage: `${P}/home.webp`,
    cardDescription:
      "A redesign concept for PayBills Africa, where people pay bills across African countries with mobile money, cards or Brij wallets. Covers biller search, quick sign-up, checkout, payment states, transaction history, saved payment methods and vouchers.",
    tags: [
      { icon: "solar:figma-bold", label: "Figma" },
      { icon: "mdi:credit-card-outline", label: "Fintech" },
      { icon: "mdi:sitemap-outline", label: "User Flows" },
      { icon: "mdi:monitor", label: "Web" },
    ],
    facts: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Product", value: "PayBills Africa" },
      { label: "Platform", value: "Responsive web" },
      { label: "Tool", value: "Figma" },
      { label: "Type", value: "Redesign concept" },
      { label: "Users", value: "Bill payers across Africa" },
    ],
    overview: {
      problem:
        "Paying a bill online should take seconds, but it usually means picking a biller from a long list, creating an account before you can pay, and guessing what happened when a payment hangs. PayBills Africa adds another layer: users pay across several countries, in different currencies, from mobile money, cards or Brij wallets.",
      solution:
        "I redesigned the whole payment journey around getting someone from \"I need to pay\" to \"paid\" as fast as possible. Search and categories come first, sign-up happens inside the flow only when needed, checkout is a clear three-step progress bar, and every outcome (success, pending approval, failure) has its own screen. Behind it, an account area keeps transaction history, receipts and saved payment methods in one place.",
    },
    highlights: [
      { icon: "mdi:magnify", title: "Find a Biller Fast", description: "Search by name or biller code, or browse by category." },
      { icon: "mdi:account-plus-outline", title: "Sign Up in the Flow", description: "Quick sign-up and OTP without leaving checkout." },
      { icon: "mdi:wallet-outline", title: "Multi-currency Wallets", description: "Pay from GHS, NGN or KES wallets, MoMo or card." },
      { icon: "mdi:alert-circle-outline", title: "Clear Payment States", description: "Distinct success, pending and failed screens." },
      { icon: "mdi:history", title: "History & Receipts", description: "Filter, view, download and share every transaction." },
    ],
    flows: [
      {
        title: "Start with what people came to pay",
        description:
          "The home page opens straight onto paying a bill. There's no marketing wall to scroll past first.",
        points: [
          "Categories down the side: mobile recharge, broadband, electricity, paid TV, education and gaming.",
          "Pick the biller country, then search or browse billers, or jump straight in with a biller code.",
          "Trust points (secure payment, payment protection, 24/7 support) sit right under the form.",
        ],
        screens: [
          { src: `${P}/home.webp`, label: "Search a biller", device: "desktop" },
          { src: `${P}/mobile-recharge.webp`, label: "Mobile recharge form", device: "desktop" },
        ],
      },
      {
        title: "Sign up only when it's needed",
        description: "New users can start paying before they have an account. Sign-up appears inside the flow at the moment it's required.",
        points: [
          "A quick sign-up modal asks only for phone, email and password.",
          "OTP verification happens in the same modal, then the user lands back in checkout.",
          "The page behind stays visible, so people never lose their place.",
        ],
        screens: [{ src: `${P}/quick-signup.webp`, label: "Quick sign-up during checkout", device: "desktop" }],
      },
      {
        title: "A checkout that shows every cedi",
        description: "Checkout is split into order summary, payment and done, with the full amount visible before anyone pays.",
        points: [
          "Recharge amount, fee and total payment amount are listed line by line.",
          "Payment source supports Brij wallets in several currencies, with the recommended wallet marked.",
          "A three-step progress bar shows exactly where the user is.",
        ],
        screens: [{ src: `${P}/checkout.webp`, label: "Order summary and payment source", device: "desktop" }],
      },
      {
        title: "Every payment outcome has its own screen",
        description: "Payments can succeed, wait for approval or fail, and each state tells the user what happened and what to do next.",
        points: [
          "Success confirms the amount and recipient, with options to download a receipt or go home.",
          "Pending mobile money payments list the exact steps to approve on the phone.",
          "Failure explains the problem in plain words with one clear way back.",
        ],
        screens: [
          { src: `${P}/success.webp`, label: "Bill paid successfully", device: "desktop" },
          { src: `${P}/payment-failed.webp`, label: "Payment failed", device: "desktop" },
        ],
      },
      {
        title: "An account area people can actually use",
        description: "Returning users manage everything from one sidebar: profile, transactions, password and payment methods.",
        points: [
          "Transaction history with search, filters, status badges, and view, download and share actions.",
          "A detail drawer shows the full record of any transaction.",
          "Saved mobile money wallets and bank accounts as cards, with edit, deactivate and remove options.",
        ],
        screens: [
          { src: `${P}/transactions.webp`, label: "Transaction history", device: "desktop" },
          { src: `${P}/payment-methods.webp`, label: "Saved payment methods", device: "desktop" },
        ],
      },
    ],
    palette: [
      { hex: "#F5A70A", ink: "#111111" },
      { hex: "#FCE6CC", ink: "#111111" },
      { hex: "#F5F5F5", ink: "#111111" },
      { hex: "#1E3D3A", ink: "#FFFFFF" },
      { hex: "#111111", ink: "#FFFFFF" },
    ],
    paletteNote:
      "A warm amber for every primary action, so the next step is always obvious, on a calm light-grey canvas. Real photography of people paying on their phones adds warmth to an otherwise utilitarian product.",
    gallery: [
      { src: `${P}/home.webp`, label: "Search a biller" },
      { src: `${P}/quick-signup.webp`, label: "Quick sign-up" },
      { src: `${P}/checkout.webp`, label: "Checkout" },
      { src: `${P}/success.webp`, label: "Payment successful" },
      { src: `${P}/transaction-detail.webp`, label: "Transaction detail" },
      { src: `${P}/vouchers.webp`, label: "Gaming vouchers" },
    ],
  },
  {
    slug: "ghana-chamber-of-mines",
    name: "Ghana Chamber of Mines",
    tagline: "A website and membership portal for Ghana's main minerals industry association",
    category: "Web & Dashboard Design",
    year: "2025",
    statusLabel: "Designed at InnovaGHX",
    banner: `${C}/hero.webp`,
    cardImage: `${C}/home.webp`,
    cardDescription:
      "A public website for the Ghana Chamber of Mines covering news, publications, leadership and members, plus a multi-step online membership application and an admin dashboard where staff review and approve applicants. Desktop and mobile.",
    tags: [
      { icon: "solar:figma-bold", label: "Figma" },
      { icon: "mdi:web", label: "Website" },
      { icon: "mdi:view-dashboard-outline", label: "Admin Dashboard" },
      { icon: "mdi:cellphone", label: "Mobile" },
    ],
    facts: [
      { label: "Role", value: "UI/UX Designer" },
      { label: "Client", value: "Ghana Chamber of Mines" },
      { label: "Studio", value: "InnovaGHX" },
      { label: "Platforms", value: "Web, mobile, admin" },
      { label: "Tool", value: "Figma" },
      { label: "Users", value: "Public, members, staff" },
    ],
    overview: {
      problem:
        "The Chamber represents the companies involved in mineral exploration, production and processing in Ghana. Its website needs to serve very different people: journalists and the public looking for news and publications, companies wanting to join, and staff who process membership applications.",
      solution:
        "I designed a public website with a strong mining identity and clear paths to news, publications, leadership and members, a guided five-step membership application, and an admin dashboard where staff see application numbers at a glance and approve or decline each applicant.",
    },
    highlights: [
      { icon: "mdi:newspaper-variant-outline", title: "News & Publications", description: "Searchable articles, speeches and downloadable reports." },
      { icon: "mdi:account-group-outline", title: "Members Directory", description: "Member companies grouped by category." },
      { icon: "mdi:form-select", title: "Guided Application", description: "A five-step membership form with document upload." },
      { icon: "mdi:view-dashboard-outline", title: "Admin Review", description: "Application stats, filters and approve or decline actions." },
      { icon: "mdi:cellphone", title: "Mobile Ready", description: "Every public page designed for phones too." },
    ],
    flows: [
      {
        title: "A homepage that says what the Chamber is",
        description: "The homepage leads with industry imagery and a plain statement of what the Chamber does, then surfaces the content people visit for.",
        points: [
          "A full-width hero carousel with direct links to the latest publication and to membership.",
          "A large About statement explains the Chamber's role in one sentence.",
          "Featured news, recent speeches and publications, and members follow in clear sections.",
        ],
        screens: [
          { src: `${C}/home.webp`, label: "Homepage", device: "desktop" },
          { src: `${C}/home-mobile.webp`, label: "Homepage on mobile", device: "mobile" },
        ],
      },
      {
        title: "Publications that are easy to search",
        description: "Reports, speeches and press releases are a big part of what the Chamber publishes, so they get proper search and browsing.",
        points: [
          "A search bar at the top of the media centre, with category tabs.",
          "Card grids for news and articles, and a compact list view with download buttons for documents.",
          "Pagination with a clear count of results.",
        ],
        screens: [
          { src: `${C}/publications.webp`, label: "News and articles", device: "desktop" },
          { src: `${C}/publication-list.webp`, label: "Downloadable publications", device: "desktop" },
        ],
      },
      {
        title: "A membership application in five clear steps",
        description: "Joining the Chamber means a long form with supporting documents, so it's broken into steps that each explain what's needed.",
        points: [
          "Company information, primary contact, membership details, document upload, then review and submit.",
          "A vertical stepper explains every step, so applicants know what's coming before they start.",
          "Upload areas name the documents needed, such as a business registration or tax clearance certificate.",
        ],
        screens: [
          { src: `${C}/apply-step1.webp`, label: "Step 1: company information", device: "desktop" },
          { src: `${C}/apply-documents.webp`, label: "Document upload", device: "desktop" },
        ],
      },
      {
        title: "An admin dashboard for reviewing applicants",
        description: "Staff see the state of all applications at a glance and can act on each one without leaving the list.",
        points: [
          "Stat cards for total, pending, approved and rejected applicants.",
          "A searchable, filterable applicant table with export.",
          "A detail drawer shows company, contact and membership information, with approve or decline actions.",
        ],
        screens: [
          { src: `${C}/admin-applications.webp`, label: "Registration applications", device: "desktop" },
          { src: `${C}/admin-application-detail.webp`, label: "Application detail", device: "mobile" },
        ],
      },
    ],
    palette: [
      { hex: "#6B0000", ink: "#FFFFFF" },
      { hex: "#E8860C", ink: "#111111" },
      { hex: "#FDDDB8", ink: "#111111" },
      { hex: "#FFFFFF", ink: "#111111" },
      { hex: "#1A1A1A", ink: "#FFFFFF" },
    ],
    paletteNote:
      "A deep maroon and a warm orange taken from the Chamber's logo, a soft sand colour for the footer and highlights, and a thin red, gold and green stripe that ties the site to Ghana.",
    gallery: [
      { src: `${C}/about.webp`, label: "About and leadership" },
      { src: `${C}/members.webp`, label: "Members" },
      { src: `${C}/publications-mobile.webp`, label: "Publications on mobile" },
      { src: `${C}/admin-login.webp`, label: "Admin login" },
      { src: `${C}/admin-approve.webp`, label: "Approve an application" },
      { src: `${C}/apply-documents.webp`, label: "Document upload" },
    ],
  },
  {
    slug: "sealam-consult",
    name: "Sealam Consult",
    tagline: "Designed and built: a bold website for a communications, events and marketing agency",
    category: "Web Design & Build",
    year: "2025",
    statusLabel: "Live",
    banner: `${S}/hero.webp`,
    cardImage: `${S}/home.webp`,
    liveUrl: "https://www.sealamconsult.com/",
    cardDescription:
      "Website design for Sealam Consult, a full-service communications and events agency: home, about, services, portfolio case studies, publications and contact. I designed it in Figma and then built the live site.",
    tags: [
      { icon: "solar:figma-bold", label: "Figma" },
      { icon: "mdi:web", label: "Website" },
      { icon: "mdi:code-tags", label: "Designed & Built" },
      { icon: "mdi:palette-outline", label: "Visual Design" },
    ],
    facts: [
      { label: "Role", value: "Designer & developer" },
      { label: "Client", value: "Sealam Consult" },
      { label: "Platform", value: "Responsive web" },
      { label: "Tool", value: "Figma" },
      { label: "Pages", value: "6 page templates" },
      { label: "Status", value: "Live" },
    ],
    overview: {
      problem:
        "Sealam Consult offers public relations, events, and marketing and advertising. An agency that sells creativity needs a website that feels like its work: confident, visual and easy to scan for the services and projects that win clients.",
      solution:
        "I designed a monochrome, editorial site with big type, geometric brand shapes and lots of space for project imagery. Then I built it myself, so the live site matches the design exactly.",
    },
    highlights: [
      { icon: "mdi:format-size", title: "Editorial Type", description: "Large headlines that carry the brand's voice." },
      { icon: "mdi:shape-outline", title: "Brand Shapes", description: "A set of geometric shapes used across every page." },
      { icon: "mdi:briefcase-outline", title: "Portfolio Pages", description: "Case-study pages with project details and a gallery." },
      { icon: "mdi:newspaper-variant-outline", title: "Publications", description: "Filterable articles with categories and search." },
      { icon: "mdi:code-tags", title: "Designed & Built", description: "Built by the same person who designed it." },
    ],
    flows: [
      {
        title: "A homepage that leads with the brand story",
        description: "The homepage opens with a strong statement and a dark hero, then moves into who Sealam is and what it offers.",
        points: [
          "A bold headline, \"We tell your Brand's Story with Impact\", with schedule-a-call and contact actions.",
          "Client logos right under the hero for instant credibility.",
          "Services as three large cards, followed by featured work.",
        ],
        screens: [{ src: `${S}/home.webp`, label: "Homepage", device: "desktop" }],
      },
      {
        title: "Services explained one by one",
        description: "Each service gets its own section with an image, a short explanation and a checklist of what's included.",
        points: [
          "Marketing and advertising, event management, and public relations each have their own section.",
          "Checklists make each service easy to scan.",
          "Every section links to a deeper page.",
        ],
        screens: [{ src: `${S}/services.webp`, label: "Our services", device: "desktop" }],
      },
      {
        title: "Portfolio pages that sell the work",
        description: "Case-study pages put the project imagery first, then the facts a prospective client wants.",
        points: [
          "A large hero image, then project title, client, category and date.",
          "A project overview and client description side by side.",
          "A gallery of the work underneath.",
        ],
        screens: [{ src: `${S}/portfolio-detail.webp`, label: "Portfolio case study", device: "desktop" }],
      },
    ],
    palette: [
      { hex: "#141414", ink: "#FFFFFF" },
      { hex: "#3C3C3C", ink: "#FFFFFF" },
      { hex: "#F5F5F5", ink: "#141414" },
      { hex: "#FFFFFF", ink: "#141414" },
    ],
    paletteNote:
      "A confident black and white palette, so the agency's client work brings the colour. Geometric brand shapes in dark grey add texture to hero and call-to-action sections.",
    gallery: [
      { src: `${S}/about.webp`, label: "About us" },
      { src: `${S}/publications.webp`, label: "Publications" },
      { src: `${S}/contact.webp`, label: "Contact" },
    ],
  },
];

export function getDesignCaseStudy(slug: string) {
  return designCaseStudies.find((s) => s.slug === slug);
}
