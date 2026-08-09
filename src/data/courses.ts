export type CourseIconKey = "book-open" | "sparkles" | "users" | "graduation-cap";

export interface Course {
  slug: string;
  icon: CourseIconKey;
  title: string;
  description: string;
  level: string;
  /** Longer body copy for the individual course detail page. */
  longDescription: string;
  /** What a student can expect to walk away with. */
  outcomes: string[];
}

/**
 * Course data — single source of truth consumed by the homepage
 * "Featured Courses" section, the /courses listing, and each
 * individual /courses/[slug] detail page. Edit here once; every
 * page that references a course stays in sync automatically.
 */
export const courses: Course[] = [
  {
    slug: "foundations",
    icon: "book-open",
    title: "Qur'an Reading Foundations",
    description:
      "Master the Arabic alphabet and reading fluency with structured, one-to-one guidance.",
    level: "Beginner",
    longDescription:
      "This course is where every student begins. Starting from letter recognition, you'll build toward connected reading — sounding out words correctly and confidently, with a teacher correcting pronunciation in real time at every step.",
    outcomes: [
      "Recognise and pronounce all 28 Arabic letters",
      "Read connected words with correct letter forms",
      "Build the foundation needed for Tajweed study",
    ],
  },
  {
    slug: "tajweed",
    icon: "sparkles",
    title: "Tajweed Mastery",
    description:
      "Learn the rules of correct pronunciation and beautify your recitation.",
    level: "Intermediate",
    longDescription:
      "For students who can already read, this course focuses on the rules that make recitation correct and beautiful — proper articulation points (makharij), elongation rules, and the rhythm of measured recitation.",
    outcomes: [
      "Apply core Tajweed rules while reading",
      "Correctly articulate every letter's makhraj",
      "Recite with proper rhythm and elongation",
    ],
  },
  {
    slug: "family",
    icon: "users",
    title: "Family Qur'an Circle",
    description:
      "A shared learning track designed for parents and children to progress together.",
    level: "All levels",
    longDescription:
      "Designed for families learning together, this track paces lessons so parents and children can progress side by side, with shared practice tasks that turn Qur'an learning into a family habit rather than a solo chore.",
    outcomes: [
      "A shared weekly rhythm the whole family follows",
      "Age-appropriate pacing for each family member",
      "Practical tools for practicing together at home",
    ],
  },
  {
    slug: "advanced",
    icon: "graduation-cap",
    title: "Advanced Recitation Track",
    description: "For confident readers ready to refine and perfect their recitation.",
    level: "Advanced",
    longDescription:
      "For students who read fluently and know their Tajweed, this track is focused, detailed refinement — polishing recitation until it's smooth, confident, and correct at a level ready for public or ceremonial recitation.",
    outcomes: [
      "Refine recitation to a polished, confident standard",
      "Correct subtle, advanced pronunciation habits",
      "Build the consistency needed for public recitation",
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
