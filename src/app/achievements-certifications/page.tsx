import { Award, BookOpen } from "lucide-react";

export const metadata = {
  title: "Achievements & Certifications | Khushi",
  description: "Achievements and certifications of Khushi Bansal.",
};

const certifications = [
  {
    title: "IBM Certified — Introduction to Cloud Computing",
    date: "Jan 2024",
    platform: "Coursera",
  },
  {
    title: "IBM Certified — DevOps",
    date: "Feb 2024",
    platform: "Coursera",
  },
  {
    title: "Software Engineering Job Simulation",
    org: "Accenture (Forage)",
    focus: "Architecture, Security, Agile, Testing",
    date: "May 2025",
  },
];

const achievements = [
  {
    title: "Hacktoberfest 2025",
    description:
      "Completed Hacktoberfest 2025, contributing to open source, showcasing commitment to collaboration.",
  },
  {
    title: "National Symposium — Greentech Innovate",
    description:
      'Presented research on "Best Practices for Waste Reduction and Resource Efficiency in Industrial Processes" at National Symposium on Greentech Innovate, Chitkara University, Punjab (Dec 2023). Name published in official conference proceedings.',
  },
];

export default function AchievementsCertificationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl opacity-0 animate-fade-in-up">
        Achievements & Certifications
      </h1>

      {/* Dashboard-style grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Certifications panel */}
        <div className="glass rounded-2xl opacity-0 animate-fade-in-up animation-delay-100 transition-shadow hover:shadow-lg hover:shadow-violet-500/5">
          <div className="border-b border-white/10 px-6 py-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <BookOpen size={22} className="text-violet-400" />
              Certifications
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {certifications.map((cert, i) => (
              <div key={i} className="px-6 py-4">
                <p className="font-medium text-white">{cert.title}</p>
                {cert.org && (
                  <p className="text-sm text-slate-400">{cert.org}</p>
                )}
                {cert.focus && (
                  <p className="text-sm text-violet-400">{cert.focus}</p>
                )}
                <p className="mt-1 text-xs text-slate-500">
                  {cert.platform || cert.org} · {cert.date}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements panel */}
        <div className="glass rounded-2xl opacity-0 animate-fade-in-up animation-delay-200 transition-shadow hover:shadow-lg hover:shadow-violet-500/5">
          <div className="border-b border-white/10 px-6 py-4">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Award size={22} className="text-violet-400" />
              Achievements
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {achievements.map((item, i) => (
              <div key={i} className="px-6 py-4">
                <p className="font-medium text-white">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
