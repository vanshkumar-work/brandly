/**
 * All Home page section copy and structured data.
 * Edit this file to update headlines, services, timelines, categories, case studies, and FAQs.
 */

export const heroData = {
  brandName: "Brandly",
  tagline: "Creator partnerships, reimagined",
  headline: "Connecting thoughtful brands with creators people genuinely trust.",
  subtext:
    "Brandly pairs emerging and established creators with consumer brands for both paid sponsorships and curated product-for-promotion collaborations—managed end-to-end with transparent deliverables and timely payouts.",
  primaryCta: {
    label: "Join as Creator",
    href: "/join",
  },
  secondaryCta: {
    label: "Partner with Us",
    href: "/brands",
  },
};

export interface TrustLogoItem {
  id: string;
  name: string;
  category: string;
}

export const trustLogosData = {
  heading: "Brands we've worked with",
  note: "Placeholder partner logos — replace with your brand clients",
  logos: [
    { id: "aurelia", name: "Aurelia Care", category: "Skincare" },
    { id: "kora", name: "Kora Botanics", category: "Wellness" },
    { id: "veloce", name: "Veloce Tech", category: "Consumer Audio" },
    { id: "hearth", name: "Hearth Pantry", category: "Artisanal Food" },
    { id: "noor", name: "Noor Atelier", category: "Apparel" },
    { id: "oakhaven", name: "Oakhaven Home", category: "Living" },
  ] satisfies TrustLogoItem[],
};

export const aboutPreviewData = {
  eyebrow: "About Brandly",
  title: "Built for partnerships that feel human, fair, and measurable.",
  paragraphs: [
    "Too many influencer campaigns fail because creators are treated like ad slots and brands are left chasing spreadsheets. Brandly was built to change how both sides work together.",
    "Whether a young D2C label is seeding its first 30 products through barter collaborations or an established brand is scaling multi-platform paid campaigns, we curate every match manually, protect creator bandwidth, and track outcomes that go beyond vanity likes.",
  ],
  highlights: [
    "Manual creator vetting for audience authenticity and content craft",
    "Structured barter agreements with clear product value & deliverables",
    "Milestone-tracked paid campaigns with predictable payout schedules",
  ],
  ctaLabel: "Read our story",
  ctaHref: "/about",
};

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  iconName:
    | "BadgeIndianRupee"
    | "Gift"
    | "ClipboardCheck"
    | "Video"
    | "Compass";
}

export const servicesData = {
  eyebrow: "Our Services",
  title: "Flexible collaboration models designed around your goals",
  subtitle:
    "From structured barter seeding for product trials to full-funnel paid sponsorships and UGC production, we manage every step with clarity.",
  items: [
    {
      id: "paid-promotions",
      title: "Paid Promotions",
      description:
        "Sponsored Reels, YouTube integrations, and multi-touch creator storytelling backed by clear briefs, usage terms, and on-time creator payouts.",
      tag: "High-reach sponsorships",
      iconName: "BadgeIndianRupee",
    },
    {
      id: "barter-collaborations",
      title: "Barter Collaborations",
      description:
        "Product-for-promotion seeding where creators receive curated products they genuinely want to try in exchange for honest, well-crafted content.",
      tag: "Product seeding",
      iconName: "Gift",
    },
    {
      id: "campaign-management",
      title: "Campaign Management",
      description:
        "End-to-end coordination—shortlisting, outreach, contracting, script feedback, dispatch tracking, go-live schedules, and post-campaign analytics.",
      tag: "Full-service execution",
      iconName: "ClipboardCheck",
    },
    {
      id: "ugc-content",
      title: "UGC Content",
      description:
        "Conversion-ready vertical videos, product demos, and testimonials created by vetted storytellers for your brand's social channels and paid media.",
      tag: "Ad-ready creative",
      iconName: "Video",
    },
    {
      id: "creator-discovery",
      title: "Creator Discovery & Matching",
      description:
        "Audience-first matchmaking based on location, language, niche depth, comment sentiment, and historical engagement—never inflated follower counts.",
      tag: "Precision shortlists",
      iconName: "Compass",
    },
  ] satisfies ServiceItem[],
};

export interface TimelineStep {
  step: string;
  title: string;
  description: string;
}

export const howItWorksData = {
  eyebrow: "How It Works",
  title: "One clear workflow for brands and creators",
  subtitle:
    "Switch between brand and creator workflows to see how a campaign moves from first brief to final report.",
  brands: [
    {
      step: "01",
      title: "Share your campaign brief",
      description:
        "Tell us your product, campaign goal, timeline, and whether you want paid promotions, barter seeding, or a hybrid mix.",
    },
    {
      step: "02",
      title: "Review a curated shortlist",
      description:
        "Within 48 hours, receive vetted creator profiles with audience demographics, engagement health, and transparent rates.",
    },
    {
      step: "03",
      title: "Approve drafts & go live",
      description:
        "We coordinate product dispatches, creative guidelines, and draft reviews so every post launches cleanly and on brand.",
    },
    {
      step: "04",
      title: "Track real campaign outcomes",
      description:
        "Access consolidated reach, saves, link clicks, and downloadable content assets in one clean wrap-up summary.",
    },
  ] satisfies TimelineStep[],
  creators: [
    {
      step: "01",
      title: "Create your creator profile",
      description:
        "Submit your social handles, content niches, audience languages, and whether you're open to paid, barter, or both.",
    },
    {
      step: "02",
      title: "Get matched with fit-first briefs",
      description:
        "Receive brand opportunities tailored to your audience and style—plus updates inside our curated WhatsApp creator community.",
    },
    {
      step: "03",
      title: "Create & collaborate smoothly",
      description:
        "Confirm clear deliverables upfront, receive barter products or advance confirmation, and publish content in your authentic voice.",
    },
    {
      step: "04",
      title: "Get paid on schedule",
      description:
        "Submit your live link and invoice effortlessly. Paid collaborations settle within predictable timelines with zero follow-up hassle.",
    },
  ] satisfies TimelineStep[],
};

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "ShieldCheck"
    | "Receipt"
    | "Clock"
    | "BarChart3"
    | "Handshake"
    | "MessageSquareHeart";
}

export const whyChooseData = {
  eyebrow: "Why Choose Brandly",
  title: "Agency rigour with a creator-first mindset",
  subtitle:
    "We operate on clear agreements, real audience checks, and respectful communication on both sides of the table.",
  items: [
    {
      id: "vetted-creators",
      title: "Vetted Creators Only",
      description:
        "Every creator profile is checked for engagement authenticity, audience geography, and visual storytelling quality before onboarding.",
      iconName: "ShieldCheck",
    },
    {
      id: "transparent-pricing",
      title: "Transparent Pricing",
      description:
        "Clear creator fees and clearly separated management costs—no opaque bundles or surprise post-campaign add-ons.",
      iconName: "Receipt",
    },
    {
      id: "fast-turnaround",
      title: "Fast Turnaround",
      description:
        "Receive vetted creator shortlists in 48 hours and launch agile barter or paid micro-campaigns in under two weeks.",
      iconName: "Clock",
    },
    {
      id: "performance-reporting",
      title: "Performance Reporting",
      description:
        "Post-campaign summaries track views, saves, shares, comments, and UTM conversions so you know what actually resonated.",
      iconName: "BarChart3",
    },
    {
      id: "paid-and-barter",
      title: "Paid & Barter Flexibility",
      description:
        "Combine always-on product seeding with high-impact paid creators in one cohesive calendar without juggling multiple vendors.",
      iconName: "Handshake",
    },
    {
      id: "creator-support",
      title: "Human Campaign Support",
      description:
        "Dedicated managers on WhatsApp and email ensure briefs are never lost in translation and timelines stay stress-free.",
      iconName: "MessageSquareHeart",
    },
  ] satisfies FeatureItem[],
};

export interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  iconName:
    | "Shirt"
    | "Sparkles"
    | "Utensils"
    | "Cpu"
    | "Dumbbell"
    | "Plane"
    | "Coffee"
    | "Baby"
    | "Gamepad2";
}

export const categoriesData = {
  eyebrow: "Creator Categories",
  title: "Voices across 9 high-intent consumer niches",
  subtitle:
    "From everyday lifestyle storytellers to specialist tech reviewers, our roster spans nano, micro, mid-tier, and macro talent.",
  items: [
    {
      id: "fashion",
      name: "Fashion",
      subtitle: "Lookbooks, styling & apparel",
      iconName: "Shirt",
    },
    {
      id: "beauty",
      name: "Beauty",
      subtitle: "Skincare routines & makeup",
      iconName: "Sparkles",
    },
    {
      id: "food",
      name: "Food",
      subtitle: "Recipes, dining & FMCG",
      iconName: "Utensils",
    },
    {
      id: "tech",
      name: "Tech",
      subtitle: "Gadgets, apps & SaaS",
      iconName: "Cpu",
    },
    {
      id: "fitness",
      name: "Fitness",
      subtitle: "Training, nutrition & wellness",
      iconName: "Dumbbell",
    },
    {
      id: "travel",
      name: "Travel",
      subtitle: "Stays, gear & itineraries",
      iconName: "Plane",
    },
    {
      id: "lifestyle",
      name: "Lifestyle",
      subtitle: "Home, routines & culture",
      iconName: "Coffee",
    },
    {
      id: "parenting",
      name: "Parenting",
      subtitle: "Family, kids & baby care",
      iconName: "Baby",
    },
    {
      id: "gaming",
      name: "Gaming",
      subtitle: "Streams, setups & esports",
      iconName: "Gamepad2",
    },
  ] satisfies CategoryItem[],
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData = {
  eyebrow: "Frequently Asked Questions",
  title: "Clear answers before you apply or brief a campaign",
  subtitle:
    "Everything creators and brands commonly ask about paid vs. barter partnerships, onboarding, and timelines.",
  items: [
    {
      id: "faq-1",
      question: "What is the difference between Paid and Barter collaborations?",
      answer:
        "In a Paid collaboration, creators receive monetary compensation for agreed deliverables (Reels, Stories, YouTube integrations, or UGC) plus product samples where relevant. In a Barter collaboration, brands provide curated products or experiences of clear retail value in exchange for agreed content deliverables—ideal for emerging creators building portfolios and brands seeding new launches.",
    },
    {
      id: "faq-2",
      question: "How do I join Brandly as a creator?",
      answer:
        "Click 'Join as Creator' to complete our 4-step registration form with your handles, audience stats, niches, and collaboration preferences. Our talent team reviews new profiles weekly and adds approved creators to our roster and WhatsApp community.",
    },
    {
      id: "faq-3",
      question: "What are the eligibility criteria for creators?",
      answer:
        "We welcome creators starting from 1,000+ followers as long as your content is original, consistent, and shows authentic community engagement. We evaluate audience quality, visual craft, and comment authenticity rather than follower count alone.",
    },
    {
      id: "faq-4",
      question: "How and when do creator payments happen?",
      answer:
        "Payment terms are confirmed in writing before you start shooting. For paid collaborations, payouts are processed via bank transfer / UPI within 15–30 days of deliverables going live and invoice submission (exact schedule noted on every campaign brief).",
    },
    {
      id: "faq-5",
      question: "Can brands run a mix of barter and paid creators in one campaign?",
      answer:
        "Yes—many of our partner brands combine a barter seeding wave (for broad product trials and UGC) with a targeted paid tier of micro or mid-tier creators to anchor reach and conversions.",
    },
    {
      id: "faq-6",
      question: "Does Brandly charge creators a fee to join?",
      answer:
        "Never. Joining the Brandly creator roster and our WhatsApp creator community is 100% free.",
    },
  ] satisfies FaqItem[],
};
