// Portfolio data — replace these with your actual work
export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Luxe Brand Identity",
    category: "Branding",
    description:
      "Complete brand identity design for Luxe, a premium fashion label. Includes logo, color palette, typography, and brand guidelines.",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&h=600&fit=crop",
    tags: ["Logo Design", "Brand Guidelines", "Typography"],
  },
  {
    id: 2,
    title: "FinEdge Dashboard UI",
    category: "UI/UX",
    description:
      "Modern SaaS dashboard interface for FinEdge, a fintech startup. Clean data visualization and intuitive user flows.",
    image: "https://images.unsplash.com/photo-1618788372246-79faff0c3742?w=800&h=600&fit=crop",
    tags: ["UI Design", "Dashboard", "Fintech"],
  },
  {
    id: 3,
    title: "Bloom Wedding Invitations",
    category: "Print Design",
    description:
      "Elegant wedding invitation suite with floral motifs, gold foil accents, and custom calligraphy.",
    image: "https://images.unsplash.com/photo-1607191134256-11fea531e399?w=800&h=600&fit=crop",
    tags: ["Print", "Invitation", "Typography"],
  },
  {
    id: 4,
    title: "Urban Eats Packaging",
    category: "Packaging",
    description:
      "Bold, colorful packaging design for Urban Eats, a street-food-inspired restaurant chain.",
    image: "https://images.unsplash.com/photo-1586809481291-5c2c91f2e0bf?w=800&h=600&fit=crop",
    tags: ["Packaging", "Illustration", "Food"],
  },
  {
    id: 5,
    title: "Pulse Fitness App",
    category: "UI/UX",
    description:
      "Mobile fitness application with workout tracking, meal planning, and social features. Focused on accessibility and motivation.",
    image: "https://images.unsplash.com/photo-1616469829581-09693fcbd03e?w=800&h=600&fit=crop",
    tags: ["Mobile App", "UX Research", "Prototyping"],
  },
  {
    id: 6,
    title: "Aurora Cosmetics Campaign",
    category: "Advertising",
    description:
      "Full visual campaign for Aurora Cosmetics' summer collection — social media assets, billboards, and magazine spreads.",
    image: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?w=800&h=600&fit=crop",
    tags: ["Campaign", "Social Media", "Print"],
  },
];
