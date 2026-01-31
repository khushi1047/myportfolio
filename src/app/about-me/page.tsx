import { GraduationCap, Briefcase } from "lucide-react";

export const metadata = {
  title: "About Me | Khushi",
  description: "Summary and education of Khushi Bansal.",
};

export default function AboutMePage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl opacity-0 animate-fade-in-up">
        About Me
      </h1>

      <div className="space-y-12">
        <article className="glass rounded-2xl p-6 opacity-0 animate-fade-in-up animation-delay-100 sm:p-8 transition-shadow hover:shadow-lg hover:shadow-violet-500/5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-white">
            <Briefcase size={22} className="text-violet-400" />
            Summary
          </h2>
          <ul className="space-y-3 text-slate-400">
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-400" />
              Results-driven developer skilled in React, Next.js, JavaScript, Java, and MongoDB,
              focused on building fast, user-centric applications.
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-400" />
              Experienced in projects across Chrome extensions, cloud storage, and secure
              microservices architectures.
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-400" />
              Demonstrated strong communication and collaboration skills, effectively coordinating
              with teams to deliver high-impact projects.
            </li>
          </ul>
        </article>

        <article className="glass rounded-2xl p-6 opacity-0 animate-fade-in-up animation-delay-200 sm:p-8 transition-shadow hover:shadow-lg hover:shadow-violet-500/5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-white">
            <GraduationCap size={22} className="text-violet-400" />
            Education
          </h2>
          <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <p className="font-semibold text-white">
              B.Tech Computer Science Engineering
            </p>
            <p className="text-slate-400">2023–2027</p>
            <p className="mt-1 text-slate-400">
              Chitkara University Institute of Engineering and Technology, Punjab
            </p>
            
          </div>
        </article>
      </div>
    </section>
  );
}
