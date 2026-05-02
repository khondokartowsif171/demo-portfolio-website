export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Founder & CEO",
    company: "Luxe Fashion",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    quote:
      "Arafat transformed our brand from generic to extraordinary. The brand identity he created captured exactly what we envisioned — and then some. Our customers constantly compliment our packaging and logo.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Rivera",
    role: "Marketing Director",
    company: "FinEdge",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    quote:
      "Working with Arafat on our SaaS dashboard was a game-changer. He understood complex data visualization needs and turned them into a clean, intuitive interface. The user feedback has been overwhelmingly positive.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya Patel",
    role: "Creative Director",
    company: "Aurora Cosmetics",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    quote:
      "The summer campaign visuals Arafat designed for us performed 3x better than our previous campaigns. His attention to detail and creative flair is unmatched. He's now our go-to designer for all major campaigns.",
    rating: 5,
  },
  {
    id: 4,
    name: "James O'Brien",
    role: "Product Manager",
    company: "Pulse Fitness",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    quote:
      "Arafat designed our fitness app with such empathy for the end-user. The UX flows are seamless and the visual design is stunning. Our app store rating jumped from 3.8 to 4.7 after the redesign.",
    rating: 5,
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Owner",
    company: "Urban Eats",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    quote:
      "The packaging design Arafat created made our food look irresistible. Sales increased 40% the first month after the rebrand. He truly understands how design drives business results.",
    rating: 5,
  },
];
