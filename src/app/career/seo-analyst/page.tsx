import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "SEO Analyst Job Opening in Bengaluru | Baagul LLP",
  description:
    "Full-time SEO Analyst role at HSR Layout, Bengaluru. ₹18,000/month. 6 months of SEO experience or an SEO internship required. 2024–2026 graduates.",
  alternates: { canonical: "/career/seo-analyst" },
  openGraph: {
    title: "SEO Analyst Job Opening in Bengaluru | Baagul LLP",
    description:
      "Full-time SEO Analyst role at HSR Layout, Bengaluru. ₹18,000/month. 6 months of SEO experience or an SEO internship required. 2024–2026 graduates.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Analyst Job Opening in Bengaluru | Baagul LLP",
    description:
      "Full-time SEO Analyst role at HSR Layout, Bengaluru. ₹18,000/month. 6 months of SEO experience or an SEO internship required. 2024–2026 graduates.",
  },
};

const jobPostingSchema = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "SEO Analyst",
  description:
    "BAAGUL LLP is hiring a full-time SEO Analyst to work from our office in HSR Layout, Bengaluru. You will handle keyword research, on-page SEO, off-page SEO, link building and backlink creation for client websites. Candidates need at least 6 months of SEO work experience or a completed SEO / digital marketing internship, and a UG or PG degree completed in 2024, 2025 or 2026. The role requires a minimum 1-year service agreement (bond) signed on joining.",
  datePosted: "2026-11-30",
  employmentType: "FULL_TIME",
  hiringOrganization: {
    "@type": "Organization",
    name: "Baagul LLP",
    sameAs: "https://baagul.in",
    logo: "https://baagul.in/assets/baagul-brand-logo.png",
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2nd Floor Hustlehub Tech Park, HSR Layout",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560102",
      addressCountry: "IN",
    },
  },
  baseSalary: {
    "@type": "MonetaryAmount",
    currency: "INR",
    value: {
      "@type": "QuantitativeValue",
      value: 18000,
      unitText: "MONTH",
    },
  },
  experienceRequirements: {
    "@type": "OccupationalExperienceRequirements",
    monthsOfExperience: 6,
  },
  educationRequirements: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "bachelor degree",
  },
  workHours: "Monday to Saturday, 9:30 AM – 6:30 PM",
  applicantLocationRequirements: {
    "@type": "Country",
    name: "India",
  },
  jobLocationType: "TELECOMMUTE_NONE",
};

const rolesAndResponsibilities = [
  "Do keyword research and map keywords to client pages and blog topics.",
  "Optimise on-page SEO: titles, meta descriptions, headings, content, internal links and images.",
  "Carry out off-page SEO: link building, backlink creation, guest posts and directory submissions.",
  "Track rankings, traffic and backlinks, and report progress to the team.",
  "Find and fix basic technical SEO issues using Google Search Console and SEO tools.",
  "Work with the content and web teams to improve client websites.",
  "Stay updated with Google algorithm changes and SEO best practices.",
];

const requiredSkills = [
  "Basic SEO knowledge and an understanding of how search engines rank pages.",
  "Keyword research.",
  "On-page SEO.",
  "Off-page SEO, link building and backlink creation.",
  "Good written English and communication skills.",
  "Willingness to learn and take ownership of tasks.",
];

const preferredQualifications = [
  "At least 6 months of SEO work experience, or a completed SEO / digital marketing internship.",
  "Digital Marketing or SEO training or certification.",
  "Hands-on use of Google Search Console, Google Analytics, or tools such as Ahrefs, SEMrush or Ubersuggest.",
  "UG or PG degree completed, pass-out year 2024, 2025 or 2026.",
  "Willingness to sign a minimum 1-year service agreement (bond) on joining.",
];

const applyFormUrl = "https://forms.gle/QPHVuX9gSppemhZj6";

const positionDetails = [
  { label: "Experience", value: "Minimum 6 months of SEO experience or an SEO / digital marketing internship" },
  { label: "Salary", value: "₹18,000 per month" },
  { label: "Location", value: "Bengaluru, Karnataka (2nd Floor, Hustlehub Tech Park, HSR Layout)" },
  { label: "Job Type", value: "Full-Time, Work From Office" },
  { label: "Working Hours", value: "9:30 AM – 6:30 PM" },
  { label: "Working Days", value: "Monday to Saturday" },
  { label: "Eligibility", value: "UG or PG degree completed" },
  { label: "Pass-Out Year", value: "2024, 2025 & 2026" },
  { label: "Service Agreement", value: "Minimum 1-year service commitment (bond), signed on joining" },
];

export default function SeoAnalystJobPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FEF9ED] text-[#0E1153] antialiased selection:bg-[#FFA800] selection:text-[#0E1153]">
      <JsonLd data={jobPostingSchema} />
      <Header />

      <main className="flex-1 py-10 sm:py-16 px-4 sm:px-8 lg:px-12">
        {/* Single-Span Document Container */}
        <article className="max-w-4xl mx-auto bg-[#FFFFFF] border-2 border-[#0E1153] rounded-2xl p-6 sm:p-12 lg:p-16 shadow-[8px_8px_0px_#0E1153]">

          {/* Back Link */}
          <div className="mb-8">
            <Link
              href="/career"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#0E1153]/70 hover:text-[#005F4C] transition-colors"
            >
              <span>← Back to all openings</span>
            </Link>
          </div>

          {/* Opening Header */}
          <header className="pb-8 border-b-2 border-[#0E1153]/15">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FEF9ED] border border-[#0E1153] rounded-md text-[11px] font-mono font-bold uppercase tracking-wider text-[#005F4C] mb-4 shadow-[2px_2px_0px_#0E1153]">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>WE&apos;RE HIRING · FULL-TIME</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-[#0E1153] leading-tight mb-4">
              SEO Analyst
            </h1>

            {/* Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs font-bold text-[#0E1153]/80 mb-6">
              <span className="text-[#0E1153]">BAAGUL LLP</span>
              <span>·</span>
              <span>HSR Layout, Bengaluru</span>
              <span>·</span>
              <span className="px-2 py-0.5 rounded bg-[#FFA800]/20 text-[#0E1153] border border-[#FFA800]">
                Full-Time
              </span>
              <span>·</span>
              <span>Work From Office</span>
              <span>·</span>
              <span>₹18,000 / month</span>
            </div>

            <div>
              <a
                href={applyFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0E1153] text-[#FEF9ED] font-heading font-bold text-sm border-2 border-[#0E1153] shadow-[4px_4px_0px_#FFA800] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
              >
                <span>APPLY NOW</span>
                <span>→</span>
              </a>
            </div>
          </header>

          {/* Job Details Document Content (Single Span Flow) */}
          <div className="pt-8 space-y-10 text-[#0E1153]">

            {/* Tagline & Intro */}
            <section className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#005F4C]">
                Help Our Clients Get Found on Google.
              </h2>
              <p className="font-sans text-base sm:text-lg text-[#121A4A]/85 leading-relaxed">
                We are looking for an SEO Analyst who has already worked on real SEO tasks and wants to grow a career in SEO and digital marketing. You will work on keyword research, on-page and off-page SEO, and link building for client websites, alongside our marketing and web teams.
              </p>
            </section>

            {/* Experience Notice Banner */}
            <section className="p-5 sm:p-6 bg-[#FEF9ED] border-l-4 border-[#FFA800] rounded-r-xl border border-y-[#0E1153]/15 border-r-[#0E1153]/15">
              <p className="font-sans text-sm sm:text-base text-[#0E1153] font-medium leading-relaxed">
                <strong className="font-heading font-bold text-[#0E1153] block mb-1">
                  Experience Requirement:
                </strong>
                At least 6 months of proven SEO experience is required. A completed SEO or digital marketing internship also counts. Please mention the websites or projects you have worked on in your application.
              </p>
            </section>

            {/* Service Agreement Notice Banner */}
            <section className="p-5 sm:p-6 bg-[#FEF9ED] border-l-4 border-[#005F4C] rounded-r-xl border border-y-[#0E1153]/15 border-r-[#0E1153]/15">
              <p className="font-sans text-sm sm:text-base text-[#0E1153] font-medium leading-relaxed">
                <strong className="font-heading font-bold text-[#0E1153] block mb-1">
                  Service Agreement:
                </strong>
                This role requires a minimum 1-year service commitment (bond), signed at the time of joining. We invest in training you on live client projects, and this commitment lets you build solid, hands-on SEO experience with our team. Full terms are shared with the offer letter.
              </p>
            </section>

            {/* Roles & Responsibilities */}
            <section className="space-y-4 pt-4 border-t border-[#0E1153]/10">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0E1153]">
                Roles &amp; Responsibilities
              </h3>
              <ul className="space-y-3 font-sans text-sm sm:text-base text-[#121A4A]/85">
                {rolesAndResponsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[#005F4C] font-bold text-lg leading-none mt-0.5">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Required Skills */}
            <section className="space-y-4 pt-4 border-t border-[#0E1153]/10">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0E1153]">
                Required Skills
              </h3>
              <ul className="space-y-3 font-sans text-sm sm:text-base text-[#121A4A]/85">
                {requiredSkills.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[#005F4C] font-bold text-lg leading-none mt-0.5">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Preferred Qualifications */}
            <section className="space-y-4 pt-4 border-t border-[#0E1153]/10">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0E1153]">
                Eligibility &amp; Preferred Qualifications
              </h3>
              <ul className="space-y-3 font-sans text-sm sm:text-base text-[#121A4A]/85">
                {preferredQualifications.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[#005F4C] font-bold text-lg leading-none mt-0.5">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Job Criteria Table / Overview */}
            <section className="pt-4 border-t border-[#0E1153]/10">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0E1153] mb-4">
                Position Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-sm">
                {positionDetails.map((detail) => (
                  <div key={detail.label} className="p-4 bg-[#FAF8F5] rounded-xl border border-[#0E1153]/15">
                    <span className="font-mono text-xs font-bold text-[#0E1153]/60 uppercase block mb-1">
                      {detail.label}
                    </span>
                    <span className="font-medium text-[#0E1153]">{detail.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Ready to Apply & Closing Section */}
            <section className="pt-8 border-t-2 border-[#0E1153]/15 text-center sm:text-left">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0E1153] mb-3">
                Ready to Grow Your Career in SEO?
              </h3>
              <p className="font-sans text-base text-[#121A4A]/85 mb-8 max-w-2xl">
                Join BAAGUL LLP and work on real client websites with a team that does SEO, web design and digital marketing every day.
              </p>

              <div>
                <a
                  href={applyFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-[#FFA800] text-[#0E1153] font-heading font-bold text-base border-2 border-[#0E1153] shadow-[4px_4px_0px_#0E1153] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#0E1153] transition-all"
                >
                  <span>APPLY NOW</span>
                  <span>→</span>
                </a>
              </div>

              <div className="pt-8 mt-8 border-t border-[#0E1153]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#0E1153]/60">
                <span>Website: https://baagul.in</span>
                <span>BAAGUL LLP · Bengaluru, Karnataka</span>
              </div>
            </section>

          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}
