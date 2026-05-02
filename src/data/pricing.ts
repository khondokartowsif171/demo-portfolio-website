export interface PricingPlan {
  id: number;
  name: string;
  tagline: string;
  price: string;
  originalPrice?: string;
  period: string;
  popular: boolean;
  features: string[];
  cta: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: "Basic",
    tagline: "Perfect for startups",
    price: "$499",
    period: "per project",
    popular: false,
    features: [
      "Single design concept",
      "2 revision rounds",
      "Source files included",
      "72-hour delivery",
      "Email support",
      "1 design category",
    ],
    cta: "Get Started",
  },
  {
    id: 2,
    name: "Standard",
    tagline: "Most popular choice",
    price: "$1,299",
    period: "per project",
    popular: true,
    features: [
      "3 design concepts",
      "Unlimited revisions",
      "Source files + assets",
      "48-hour delivery",
      "Priority support",
      "Up to 3 design categories",
      "Brand guidelines mini-doc",
      "Social media kit included",
    ],
    cta: "Get Started",
  },
  {
    id: 3,
    name: "Premium",
    tagline: "For established brands",
    price: "$2,999",
    period: "per project",
    popular: false,
    features: [
      "Unlimited design concepts",
      "Unlimited revisions",
      "Full source files & assets",
      "24-hour priority delivery",
      "Dedicated account manager",
      "All design categories",
      "Complete brand guidelines",
      "Social media strategy kit",
      "Motion graphics included",
      "3 months post-delivery support",
    ],
    cta: "Get Started",
  },
];
