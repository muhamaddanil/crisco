import {
  FeatureCard,
  PricingPlan,
  FAQItem,
  Step,
  Testimonial,
  AboutSlide,
  PreviewFeature,
} from "@/types";

export const previewFeatures: PreviewFeature[] = [
  {
    title: "Real-Time Dashboard",
    description:
      "Monitor transactions as they happen. Track approvals, declines, and revenue flow with instant, second-by-second updates.",
  },
  {
    title: "Transaction Analytics",
    description:
      "Understand buying trends across payment methods, currencies, and global regions. Identify drop-offs and optimize your approval rates.",
  },
  {
    title: "Automated Reconciliation",
    description:
      "Gain full visibility into settlement cycles, payout schedules, and account balances. Eliminate manual tracking and close your books faster.",
  },
];

export const aboutSlides: AboutSlide[] = [
  {
    image: "/assets/images/about-slide-1.png",
    title: "Scaling Global E-commerce Transactions for Retail Brands",
    description:
      "See how top retail brands increased their checkout conversion rates by 24% and expanded into new markets using our localized payment routing.",
    stats: [
      { value: "$10M+", label: "Monthly Volume" },
      { value: "50+", label: "Countries Reached" },
      { value: "< 1s", label: "Processing Time" },
    ],
  },
  {
    image: "/assets/images/about-slide-2.png",
    title: "Powering SaaS Subscription Revenue at Scale",
    description:
      "Discover how leading SaaS companies automate recurring billing, reduce churn by 35%, and streamline their global payment operations.",
    stats: [
      { value: "$25M+", label: "Annual Revenue" },
      { value: "99.99%", label: "Uptime SLA" },
      { value: "35%", label: "Churn Reduction" },
    ],
  },
  {
    image: "/assets/images/about-template.png",
    title: "Enabling Marketplace Platforms to Scale Globally",
    description:
      "Learn how two-sided marketplaces handle complex payouts, multi-party settlements, and regulatory compliance across 80+ countries.",
    stats: [
      { value: "500K+", label: "Active Sellers" },
      { value: "80+", label: "Countries" },
      { value: "2hrs", label: "Avg. Settlement" },
    ],
  },
];

export const featureCards: FeatureCard[] = [
  {
    icon: "cloud",
    title: "Cloud-Native Uptime",
    description:
      "Reliable infrastructure built to process high transaction volumes securely with 99.99% guaranteed uptime.",
  },
  {
    icon: "cart",
    title: "Smart Subscriptions",
    description:
      "Automate your recurring billing, seamlessly manage pricing tiers, and reduce involuntary churn.",
  },
  {
    icon: "globe",
    title: "Borderless Scaling",
    description:
      "Accept payments in over 135 currencies and route transactions locally to boost international approval rates.",
  },
  {
    icon: "shield",
    title: "Universal Acceptance",
    description:
      "Support major credit cards, digital wallets like Apple Pay, and popular local payment methods out of the box.",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Standard",
    price: "$29",
    period: "/month",
    description:
      "Everything you need to accept payments globally and launch your online business.",
    features: [
      "Global card processing",
      "24/7 basic email support",
      "Apple Pay & Google Pay integrated",
      "Standard fraud protection tools",
      "Real-time analytics dashboard",
    ],
    cta: "Get Started",
    ctaHref: "#",
    variant: "light",
  },
  {
    name: "Growth",
    price: "$49",
    period: "/month",
    description:
      "For established businesses looking to optimize margins and unlock advanced analytics.",
    features: [
      "Lower transaction fees (2.2% + 30¢)",
      "Advanced subscription billing engines",
      "Apple Pay & Google Pay integrated",
      "Multi-currency automatic settlement",
      "Smart fraud prevention with AI",
      "Priority 24/7 chat support",
    ],
    cta: "Start Free Trial",
    ctaHref: "#",
    popular: true,
    variant: "primary",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "/ volume-based",
    description:
      "Everything you need to accept payments globally and launch your online business.",
    features: [
      "Custom volume discounts",
      "Dedicated account manager",
      "Tailored payout & settlement schedules",
      "Custom API integrations & support",
      "99.99% guaranteed uptime SLA",
    ],
    cta: "Contact Sales",
    ctaHref: "#",
    variant: "dark",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "How long does it take to receive payouts?",
    answer:
      "Funds from successful transactions are typically settled and deposited into your linked bank account within 2 business days. For enterprise accounts, we offer custom routing and next-day payout schedules to optimize your cash flow.",
  },
  {
    question: "Is the Crisco platform PCI-compliant?",
    answer:
      "Yes, Crisco is PCI DSS Level 1 certified — the highest level of security compliance in the payment industry. We handle all sensitive cardholder data so you never have to touch it, keeping your compliance scope minimal.",
  },
  {
    question: "What payment methods do you support?",
    answer:
      "We support all major credit and debit cards (Visa, Mastercard, American Express, Discover), digital wallets (Apple Pay, Google Pay, Samsung Pay), and 50+ local payment methods including iDEAL, SEPA, Alipay, and WeChat Pay.",
  },
  {
    question: "Are there any setup fees or monthly contracts?",
    answer:
      "No setup fees, no hidden costs, and no long-term contracts. All plans are pay-as-you-go with transparent per-transaction pricing. You can upgrade, downgrade, or cancel at any time without penalty.",
  },
  {
    question: "How long does the API integration usually take?",
    answer:
      "Most teams complete their integration within 2-5 days. Our pre-built SDKs for React, Node.js, Python, and Ruby, combined with extensive documentation and sandbox testing environment, make the process straightforward for developers of any skill level.",
  },
  {
    question: "Do you support multi-currency processing and settlement?",
    answer:
      "Absolutely. Crisco supports processing in over 135 currencies and can settle funds in your preferred currency. Our smart routing automatically presents prices in the customer's local currency to maximize conversion rates.",
  },
];

export const steps: Step[] = [
  {
    number: "Step 01",
    title: "Integrate the API",
    description:
      "Drop our robust, well-documented SDKs into your existing codebase. Whether you use React, Node, or Python, we have you covered.",
  },
  {
    number: "Step 02",
    title: "Configure & Test",
    description:
      "Customize your checkout UI, set up recurring billing tiers, and safely simulate transactions in our comprehensive sandbox environment.",
  },
  {
    number: "Step 03",
    title: "Go live and scale",
    description:
      "Flip the switch to live mode. Start accepting payments in over 135 currencies instantly and watch your global revenue grow.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Switching to Crisco was the best technical decision we made this year. The API is incredibly intuitive, the documentation is flawless, and our checkout conversion rate actually jumped by 18% in the first month.",
    name: "Alexander Rogue",
    role: "CTO at CloudSync, USA",
    avatar: "/assets/images/raw-8.png",
    type: "card",
  },
  {
    quote: "",
    name: "",
    role: "",
    avatar: "/assets/avatars/avatar-2.png",
    type: "video",
    videoSrc: "/assets/images/raw-16.png",
  },
  {
    quote:
      "Managing international payouts used to be a total nightmare for our accounting department. With Crisco's automated settlement and real-time dashboard, we've saved countless hours and eliminated manual reconciliation entirely.",
    name: "Sarah Jenkins",
    role: "VP of Finance at OmniRetail, USA",
    avatar: "/assets/images/raw-13.png",
    type: "card",
  },
];

export const blogPosts = [
  {
    category: "Product",
    title: "Introducing AI-Powered Fraud Detection: Real-Time Protection at Scale",
    excerpt:
      "Learn how our new machine learning models identify and block fraudulent transactions with 99.7% accuracy before they impact your business.",
    author: "Marcus Chen",
    date: "June 18, 2026",
    readTime: "5 min read",
    image: "/assets/images/blog-1.png",
    href: "#",
  },
  {
    category: "Engineering",
    title: "How We Built a Sub-100ms Global Payment Routing Engine",
    excerpt:
      "A deep dive into the distributed systems architecture that powers Crisco's intelligent payment routing across 135+ currencies worldwide.",
    author: "Priya Sharma",
    date: "June 12, 2026",
    readTime: "8 min read",
    image: "/assets/images/blog-2.png",
    href: "#",
  },
  {
    category: "Guides",
    title: "The Ultimate Guide to Reducing Checkout Abandonment in 2026",
    excerpt:
      "Practical strategies and data-backed insights to optimize your payment flow and recover lost revenue from cart abandonment.",
    author: "James Wilson",
    date: "June 5, 2026",
    readTime: "6 min read",
    image: "/assets/images/blog-3.png",
    href: "#",
  },
];
