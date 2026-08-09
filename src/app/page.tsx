import { BookOpen, Heart, ShieldCheck, Sparkles, Users, Video } from "lucide-react";

import { Hero } from "@/components/sections/hero";
import { WhyUs } from "@/components/sections/why-us";
import { LearningJourney } from "@/components/sections/learning-journey";
import { CourseCard } from "@/components/sections/course-card";
import { TeachingMethod } from "@/components/sections/teaching-method";
import { Testimonials } from "@/components/sections/testimonials";
import { QuoteBanner } from "@/components/sections/quote-banner";
import { CTA } from "@/components/sections/cta";

/**
 * Homepage
 * ---------------------------------------------------------------
 * Assembles the sections defined in the MBS "Homepage Sections"
 * list. All copy below is placeholder — realistic in tone and
 * length so the layout can be judged properly, but written by
 * Claude, not sourced from real course content. Replace with real
 * copy/media whenever it's ready; the section components
 * themselves won't need to change.
 */
export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Now enrolling"
        title="Learn to read the Qur'an with confidence and correct Tajweed."
        description="One-to-one, structured lessons for children and adults — from the very first letter to fluent, beautiful recitation."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "Explore Courses", href: "/courses" }}
      />

      <WhyUs
        eyebrow="Why Alif to Ihsaan"
        title="A calmer, more structured way to learn"
        description="We built the programme we wished existed — patient, methodical, and rooted in correct Tajweed from day one."
        features={[
          {
            icon: <Users strokeWidth={2} />,
            title: "One-to-one teaching",
            description:
              "Every student learns at their own pace with a dedicated, certified teacher.",
          },
          {
            icon: <ShieldCheck strokeWidth={2} />,
            title: "Carefully vetted teachers",
            description:
              "Every instructor is trained specifically in teaching Qur'an reading and Tajweed to beginners.",
          },
          {
            icon: <Video strokeWidth={2} />,
            title: "Live, interactive lessons",
            description:
              "Real-time correction and feedback — not pre-recorded videos.",
          },
          {
            icon: <Heart strokeWidth={2} />,
            title: "Built on Tarbiyah",
            description:
              "Character and adab are woven into every lesson, not treated as an afterthought.",
          },
          {
            icon: <Sparkles strokeWidth={2} />,
            title: "Structured curriculum",
            description:
              "A clear, staged path — you always know what's next and why.",
          },
          {
            icon: <BookOpen strokeWidth={2} />,
            title: "For all ages",
            description:
              "From five-year-olds taking their first steps to adults starting later in life.",
          },
        ]}
      />

      <LearningJourney
        eyebrow="Learning Journey"
        title="A clear path from your first letter to fluent recitation"
        steps={[
          {
            title: "Alphabet & Sounds",
            description: "Recognise and pronounce every Arabic letter correctly.",
          },
          {
            title: "Connected Reading",
            description: "Blend letters into words with correct Tajweed rules.",
          },
          {
            title: "Guided Recitation",
            description: "Read full passages with a teacher correcting in real time.",
          },
          {
            title: "Fluent Recitation",
            description: "Recite full passages with confidence and correct rhythm.",
          },
        ]}
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="mb-2 text-small font-semibold tracking-[0.15em] text-primary uppercase">
              Featured Courses
            </p>
            <h2 className="text-h3">Start your Qur&apos;an journey</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <CourseCard
              icon={<BookOpen strokeWidth={2} />}
              title="Qur'an Reading Foundations"
              description="Master the Arabic alphabet and reading fluency with structured, one-to-one guidance."
              level="Beginner"
              href="/courses/foundations"
            />
            <CourseCard
              icon={<Sparkles strokeWidth={2} />}
              title="Tajweed Mastery"
              description="Learn the rules of correct pronunciation and beautify your recitation."
              level="Intermediate"
              href="/courses/tajweed"
            />
            <CourseCard
              icon={<Users strokeWidth={2} />}
              title="Family Qur'an Circle"
              description="A shared learning track designed for parents and children to progress together."
              level="All levels"
              href="/courses/family"
            />
          </div>
        </div>
      </section>

      <TeachingMethod
        eyebrow="Teaching Method"
        title="How lessons work"
        tabs={[
          {
            value: "format",
            label: "Format",
            content:
              "Weekly 1:1 live video lessons, 30–45 minutes, with practice tasks between sessions and direct feedback from your teacher.",
          },
          {
            value: "curriculum",
            label: "Curriculum",
            content:
              "A staged programme covering alphabet, connected reading, Tajweed rules, and guided recitation — each stage builds on the last.",
          },
          {
            value: "teachers",
            label: "Teachers",
            content:
              "All teachers are carefully vetted and specifically trained in teaching Qur'an reading and Tajweed to beginners of all ages.",
          },
        ]}
      />

      <QuoteBanner
        arabic="وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا"
        translation="And recite the Qur'an with measured, beautiful recitation."
        source="Surah Al-Muzzammil, 73:4"
      />

      <Testimonials
        eyebrow="Testimonials"
        title="What our students say"
        testimonials={[
          {
            quote:
              "My son went from not knowing the alphabet to reading full pages in six months.",
            name: "Amina R.",
            role: "Parent of a student",
          },
          {
            quote:
              "The Tajweed course finally made the rules click for me as an adult learner.",
            name: "Yusuf K.",
            role: "Adult student",
          },
          {
            quote: "Patient, structured, and genuinely caring teachers.",
            name: "Fatima S.",
            role: "Parent of a student",
          },
        ]}
      />

      <CTA
        title="Ready to begin?"
        description="Book a free trial lesson and see our teaching method for yourself — no commitment required."
        primaryCta={{ label: "Book a Free Trial", href: "/book-trial" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
