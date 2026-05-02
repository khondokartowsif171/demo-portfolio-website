export interface Service {
  id: number;
  icon: string; // emoji icon
  title: string;
  description: string;
  highlights: string[];
}

export const services: Service[] = [
  {
    id: 1,
    icon: "🎨",
    title: "Brand Identity Design",
    description:
      "Crafting memorable brand identities that resonate with your audience — from logo design to complete brand guidelines.",
    highlights: [
      "Logo Design & Variations",
      "Color Palette & Typography",
      "Brand Guidelines Document",
      "Stationery & Collateral",
    ],
  },
  {
    id: 2,
    icon: "🖥️",
    title: "UI/UX Design",
    description:
      "User-centered digital experiences with pixel-perfect interfaces, wireframing, and interactive prototyping.",
    highlights: [
      "Website & App Design",
      "Wireframing & Prototyping",
      "Design Systems",
      "Usability Testing",
    ],
  },
  {
    id: 3,
    icon: "📦",
    title: "Packaging Design",
    description:
      "Eye-catching packaging that stands out on shelves and creates an unforgettable unboxing experience.",
    highlights: [
      "Product Packaging",
      "Label Design",
      "Retail Box Design",
      "Sustainable Materials",
    ],
  },
  {
    id: 4,
    icon: "📱",
    title: "Social Media Graphics",
    description:
      "Scroll-stopping visuals for Instagram, Facebook, LinkedIn, and TikTok that boost engagement and brand awareness.",
    highlights: [
      "Post Templates",
      "Story Graphics",
      "Carousel Design",
      "Ad Creatives",
    ],
  },
  {
    id: 5,
    icon: "🖨️",
    title: "Print & Editorial Design",
    description:
      "Beautiful print materials — from business cards and brochures to magazines and annual reports.",
    highlights: [
      "Business Cards & Flyers",
      "Brochure & Catalog Design",
      "Magazine Layouts",
      "Billboard & Banner Design",
    ],
  },
  {
    id: 6,
    icon: "🎬",
    title: "Motion Graphics",
    description:
      "Captivating motion design for social media, presentations, and brand storytelling that brings ideas to life.",
    highlights: [
      "Logo Animation",
      "Explainer Videos",
      "Social Media Reels",
      "UI Micro-interactions",
    ],
  },
];
