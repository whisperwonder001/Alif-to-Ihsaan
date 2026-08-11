export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  description: string;
  imageAlt: string;
  body: string[];
}

/**
 * Blog post data
 * ---------------------------------------------------------------
 * Single source of truth for the /blog listing and each
 * /blog/[slug] detail page. `body` is an array of paragraphs
 * (plain strings) rather than markdown/HTML — simple to render,
 * simple to replace with real writing later.
 *
 * All content is placeholder, written for layout review — replace
 * with real posts when ready.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "welcome",
    category: "News",
    title: "Welcome to Alif to Ihsaan",
    description: "Why we started this platform, and what's coming next.",
    imageAlt: "Illustration representing a welcome banner",
    body: [
      "We started Alif to Ihsaan because too many students are handed a mushaf and told to sound things out, with little structure and even less feedback.",
      "This platform begins with Qur'an reading and Tajweed, taught one-to-one by certified teachers — and it's designed to grow into a complete Islamic learning platform covering Arabic, Islamic Studies, and Tarbiyah.",
      "We're glad you're here. If you have questions before your first lesson, our team is one message away.",
    ],
  },
  {
    slug: "why-tajweed-matters",
    category: "Reflection",
    title: "Why Tajweed Matters Beyond Pronunciation",
    description: "How correct recitation connects to deeper reflection on meaning.",
    imageAlt: "Illustration representing reflection during recitation",
    body: [
      "It's easy to think of Tajweed as a set of technical pronunciation rules — but its purpose runs deeper than getting sounds right.",
      "Reciting correctly slows you down. It forces attention onto each word, each pause, each elongation — and that attention is often where reflection begins.",
      "Students who learn Tajweed properly often describe a shift: recitation stops being something they rush through, and starts becoming something they sit with.",
    ],
  },
  {
    slug: "advanced-track-launch",
    category: "Update",
    title: "New Advanced Recitation Track Now Open",
    description: "Details on our new advanced recitation track for confident readers.",
    imageAlt: "Illustration representing an advanced course launch",
    body: [
      "For students who already read fluently, we've opened a new Advanced Recitation Track focused on refinement — rhythm, tone, and precision.",
      "Lessons focus on extended passage and Surah recitation, with close, personalised feedback each session.",
      "If you're a confident reader looking to polish your recitation further, this track may be the right next step.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
