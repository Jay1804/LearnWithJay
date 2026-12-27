/**
 * Central site configuration. Everything personal (URLs, email, socials) is read from
 * environment variables so nothing is invented. Set them in .env.local.
 */
const env = (v?: string) => (v && v.trim() ? v.trim() : undefined);

export const siteConfig = {
  name: "LearnWithJay",
  tagline: "Learn Today. Practice Real Skills. Build Your Career.",
  description:
    "LearnWithJay helps students, freshers and working professionals learn practical Data Analytics, SQL, Python, Power BI, AI and get job-ready — with free tutorials, practice files and interview preparation.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
  instructorName: "Jay", // change to your full name / bio in src/data/about.ts
  currencyLocale: "en-IN",
  /** Optional external booking link (Calendly, Cal.com, Google Calendar). If unset, the 1-on-1 request form is used. */
  bookingUrl: env(process.env.NEXT_PUBLIC_BOOKING_URL),
  contact: {
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },
  socials: {
    youtube: env(process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL),
    facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    linkedin: env(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    twitter: env(process.env.NEXT_PUBLIC_TWITTER_URL),
    github: env(process.env.NEXT_PUBLIC_GITHUB_URL),
    telegram: env(process.env.NEXT_PUBLIC_TELEGRAM_URL),
    whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_URL),
  },
  /** Show "Sample content" badges on placeholder data. Set to false once real content is in. */
  showSampleBadges: true,
  nav: [
    { href: "/categories", label: "Learn" },
    { href: "/courses", label: "Courses" },
    { href: "/videos", label: "Videos" },
    { href: "/resources", label: "Free Resources" },
    { href: "/practice", label: "Practice" },
    { href: "/interview-prep", label: "Interview Prep" },
    { href: "/job-ready", label: "Job-Ready" },
    { href: "/book-1on1", label: "1-on-1" },
    { href: "/#live-projects", label: "Live Projects" },
  ],
} as const;

export type SocialKey = keyof typeof siteConfig.socials;
