export const SITE_NAME = "The Curated Pin";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://the-curated-pin.cannoli-elder-1y.chatgpt.site").replace(/\/$/, "");
export const DEFAULT_SOCIAL_IMAGE = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&h=900&q=88";

export const faqs = [
  {
    question: "What does The Curated Pin publish?",
    answer: "Practical, save-worthy guides across pets, jewelry, nails, home and decor, and digital products. Each department is edited to make broad Pinterest inspiration easier to use in real life.",
  },
  {
    question: "How do you choose products and recommendations?",
    answer: "We look for usefulness, clarity, fit with the guide and reasonable value. A product is never included only because a commission may be available.",
  },
  {
    question: "Do you use affiliate links?",
    answer: "Yes, some clearly labeled links may earn us a commission at no extra cost to you. Editorial recommendations remain independent from that commission.",
  },
  {
    question: "Do I need an account to read or save an article?",
    answer: "Reading is always open. You can save on one device without an account; a free reader account lets you sync favorites and read-later guides across devices.",
  },
  {
    question: "How often is The Sunday Save sent?",
    answer: "Once a week. It contains five useful ideas and one featured guide, with an unsubscribe link in every email.",
  },
];

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
