export type Article = {
  slug: string;
  category: string;
  categorySlug: string;
  title: string;
  dek: string;
  image: string;
  readTime: string;
  sections: { heading: string; body: string }[];
};

export const categoryInfo: Record<string, { name: string; intro: string; color: string }> = {
  cats: { name: "Cats", intro: "Thoughtful care, behavior insights and small changes for happier indoor cats.", color: "#efdcd3" },
  dogs: { name: "Dogs", intro: "Practical training, care routines and everyday ideas for life with dogs.", color: "#dce6d5" },
  jewelry: { name: "Jewelry", intro: "Wearable styling ideas, gifting shortcuts and guides that make choosing easier.", color: "#eee1b7" },
  nails: { name: "Nails", intro: "A wearable edit of nail ideas, shapes and details worth taking to your next appointment.", color: "#ead4da" },
  "home-and-decor": { name: "Home & Decor", intro: "Warm, useful spaces with better styling, smarter scale and less unnecessary clutter.", color: "#d6e1dc" },
  "digital-studio": { name: "Digital Studio", intro: "Creator-friendly guides for PNGs, printables, product presentation and digital downloads.", color: "#dbd7e9" },
};

export const articles: Article[] = [
  {
    slug: "indoor-cat-enrichment", category: "Cats", categorySlug: "cats", readTime: "6 min read",
    title: "9 Indoor Enrichment Ideas for a Happier, Less Bored Cat",
    dek: "Small, repeatable ways to add more novelty, movement and choice to an indoor cat’s day.",
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1400&q=86",
    sections: [
      { heading: "Start with what your cat already loves", body: "Good enrichment does not need to mean buying a pile of new toys. Notice whether your cat is most motivated by chasing, climbing, watching, sniffing or food, then build a few short activities around that natural preference." },
      { heading: "Rotate instead of adding", body: "Keep only a small selection of toys available and rotate them every few days. A familiar toy can feel interesting again after a short break, and the room stays calmer for both you and your cat." },
      { heading: "Make the window part of the room", body: "A stable perch near a safe window turns ordinary outdoor movement into low-effort visual enrichment. Pair it with a comfortable resting surface so watching can naturally turn into napping." },
    ],
  },
  {
    slug: "cat-body-language-basics", category: "Cats", categorySlug: "cats", readTime: "7 min read",
    title: "Cat Body Language: The Everyday Signals Worth Noticing",
    dek: "A calm, beginner-friendly way to read posture, tail movement and space-seeking behavior together.",
    image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1400&q=86",
    sections: [{ heading: "Look at the whole cat", body: "One signal rarely tells the whole story. Read ears, eyes, tail, body tension and distance together, and pay attention to what changed immediately before the behavior." },{ heading: "Respect the pause", body: "When a cat turns away, moves off or becomes still, giving a little space is often the most useful response. Choice builds confidence." }],
  },
  {
    slug: "15-minute-dog-training-routine", category: "Dogs", categorySlug: "dogs", readTime: "5 min read",
    title: "The 15-Minute Training Routine for Calmer Days",
    dek: "A realistic daily rhythm built around short cues, tiny wins and consistent repetition.",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=86",
    sections: [{ heading: "Three minutes is enough to begin", body: "Short, focused repetitions can be easier for both dog and human than one long session. Pick one familiar cue, reward the response you want and stop while attention is still good." },{ heading: "Practice calm in real life", body: "Use ordinary moments such as waiting at a doorway or settling while you make coffee. Training becomes more useful when it is connected to the situations where you actually need it." },{ heading: "Finish with something easy", body: "End on a cue your dog already understands well. A predictable success keeps the routine clear and positive." }],
  },
  {
    slug: "how-to-stack-bracelets", category: "Jewelry", categorySlug: "jewelry", readTime: "6 min read",
    title: "How to Stack Bracelets Without Making It Look Overdone",
    dek: "A simple formula for mixing texture, scale and shine while keeping the wrist intentional.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=86",
    sections: [{ heading: "Choose one anchor piece", body: "Start with the bracelet that carries the most visual weight, then let smaller pieces support it. This gives the stack a clear point of view instead of asking every piece to compete." },{ heading: "Repeat one detail", body: "A repeated metal, color or shape creates continuity even when the individual bracelets are different. The repetition can be subtle." },{ heading: "Leave a little breathing room", body: "You do not need to fill the wrist. A small amount of open space makes texture easier to read and usually feels more polished." }],
  },
  {
    slug: "soft-french-nails", category: "Nails", categorySlug: "nails", readTime: "5 min read",
    title: "Soft French Nails That Feel Fresh, Not Fussy",
    dek: "Sheer bases, fine tips and restrained details for a manicure that feels polished and current.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1400&q=86",
    sections: [{ heading: "Keep the base translucent", body: "A sheer pink, milky nude or soft beige lets the nail look light and dimensional. The finish is often what makes a French manicure feel modern." },{ heading: "Scale the tip to your nail", body: "A finer line can visually lengthen shorter nails, while a slightly fuller curve works beautifully on longer almond and oval shapes." },{ heading: "Add one quiet detail", body: "If you want something extra, choose a single restrained accent such as a micro line, tiny metallic dot or one softly painted nail." }],
  },
  {
    slug: "small-space-details", category: "Home & Decor", categorySlug: "home-and-decor", readTime: "7 min read",
    title: "7 Small-Space Details That Make a Room Feel Finished",
    dek: "Small styling decisions that bring warmth, scale and intention to compact rooms.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=86",
    sections: [{ heading: "Layer the light", body: "One ceiling fixture has to work very hard. A small lamp at eye level can make a room feel warmer and more dimensional without using much floor space." },{ heading: "Give one piece more scale", body: "Tiny rooms do not require every object to be tiny. One larger artwork, rug or mirror can make the room feel more intentional and less fragmented." },{ heading: "Edit the visible surfaces", body: "Leave some breathing room around the objects you genuinely like. Negative space is part of the styling." }],
  },
  {
    slug: "build-a-png-collection", category: "Digital Studio", categorySlug: "digital-studio", readTime: "8 min read",
    title: "From One Idea to a Cohesive PNG Collection People Want to Use",
    dek: "How to turn a visual direction into a tighter, more useful digital collection instead of a folder of unrelated files.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=86",
    sections: [{ heading: "Define the collection before the files", body: "Write one sentence describing the mood, subject and intended use. That constraint makes it easier to decide which ideas belong and which ones should become a different collection." },{ heading: "Design in families", body: "Create a few repeatable families such as hero motifs, supporting elements and small accents. Buyers can combine them more naturally, and the collection feels deliberate." },{ heading: "Presentation is part of the product", body: "Clean previews, consistent naming and a simple usage note reduce uncertainty. The goal is to help someone understand what they receive before they click buy." }],
  },
  {
    slug: "digital-product-preview-guide", category: "Digital Studio", categorySlug: "digital-studio", readTime: "6 min read",
    title: "A Cleaner Way to Preview Digital Products Before You Sell Them",
    dek: "A simple mockup hierarchy for showing what is included without making the listing feel crowded.",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1400&q=86",
    sections: [{ heading: "Lead with one clear promise", body: "Your first preview should communicate the product category, visual style and the most important benefit in a glance. Save the detailed inventory for a later slide or image." },{ heading: "Show scale and use", body: "A well-chosen use-case mockup helps a buyer understand the asset more quickly than a long paragraph can." }],
  },
];
