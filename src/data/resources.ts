export interface Resource {
  slug: string;
  category: string;
  title: string;
  description: string;
  imageAlt: string;
  body: string[];
}

/**
 * Resource article data
 * ---------------------------------------------------------------
 * Single source of truth for the /resources listing and each
 * /resources/[slug] detail page. See `blog-posts.ts` for the same
 * pattern — kept as a separate data file since Resources and Blog
 * are distinct sections per the MBS page structure, even though the
 * shape is identical.
 *
 * All content is placeholder, written for layout review — replace
 * with real articles when ready.
 */
export const resources: Resource[] = [
  {
    slug: "makharij-mistakes",
    category: "Tajweed",
    title: "5 Common Makharij Mistakes",
    description: "The pronunciation errors most beginners make — and how to fix them.",
    imageAlt: "Illustration representing Tajweed pronunciation points",
    body: [
      "Makharij — the precise articulation points of each Arabic letter — is where most beginners struggle first, often without realising it.",
      "The most common mistakes involve letters that sound similar to non-native ears but originate from completely different points in the mouth and throat.",
      "A teacher correcting these in real time, lesson by lesson, is far more effective than trying to self-correct from a written guide alone.",
    ],
  },
  {
    slug: "home-routine",
    category: "Parenting",
    title: "Building a Home Qur'an Routine",
    description: "Practical ways to keep daily recitation consistent as a family.",
    imageAlt: "Illustration representing a family reading routine",
    body: [
      "Consistency matters more than duration. Ten focused minutes, every day, builds more progress than an hour once a week.",
      "Anchoring practice to an existing routine — after Fajr, before bed — makes it far more likely to stick than trying to find a 'free moment.'",
      "For families with multiple children, a shared but individually-paced routine tends to work better than expecting everyone to progress at the same speed.",
    ],
  },
  {
    slug: "first-week",
    category: "Beginners",
    title: "Your First Week Learning Arabic Letters",
    description: "What to expect and how to practice effectively as a total beginner.",
    imageAlt: "Illustration representing the Arabic alphabet",
    body: [
      "The first week is about recognition, not speed. Focus on being able to identify each letter's shape and sound before worrying about connecting them.",
      "It's normal for letters to feel confusable at first, especially ones that look similar with only a dot's difference.",
      "Short, frequent practice sessions beat long, infrequent ones — five minutes twice a day is often more effective than thirty minutes once.",
    ],
  },
  {
    slug: "ghunnah",
    category: "Tajweed",
    title: "Understanding Ghunnah in 5 Minutes",
    description: "A short, practical explanation of nasal sound rules in recitation.",
    imageAlt: "Illustration representing nasalisation in Tajweed",
    body: [
      "Ghunnah is the nasal sound that accompanies certain letters and rules in Tajweed, held for a specific, measured duration.",
      "Getting the timing right — not too short, not exaggerated — is a common early focus area with a teacher's live correction.",
      "Once it becomes natural, Ghunnah adds a distinct clarity and rhythm to recitation that's immediately recognisable.",
    ],
  },
  {
    slug: "staying-consistent",
    category: "Motivation",
    title: "Staying Consistent When Life Gets Busy",
    description: "How to protect a few minutes of daily practice, even on hard weeks.",
    imageAlt: "Illustration representing a consistent daily routine",
    body: [
      "Busy weeks are when routines break — and also when they matter most to protect, even in a reduced form.",
      "On the hardest days, aim for presence over performance: even reading a few verses slowly keeps the habit alive.",
      "A weekly lesson with a teacher provides an anchor that helps routines recover quickly after a disrupted week.",
    ],
  },
  {
    slug: "not-too-late",
    category: "Adults",
    title: "It's Not Too Late to Start",
    description: "Why learning to read Qur'an as an adult is more common than you think.",
    imageAlt: "Illustration representing an adult learner",
    body: [
      "A significant number of our students are adults learning to read Qur'an for the first time — it's far more common than most people assume.",
      "Adult learners often progress faster than expected, since they bring focus and motivation that's harder to sustain in childhood.",
      "There's no 'right age' to begin. The only real requirement is starting.",
    ],
  },
];

export function getResourceBySlug(slug: string): Resource | undefined {
  return resources.find((resource) => resource.slug === slug);
}
