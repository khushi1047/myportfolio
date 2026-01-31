import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Projects | Khushi",
  description: "Projects by Khushi Bansal.",
};

const projects = [
  {
  name: "VocifyX",
  image: "/vocifyxx.png",
  github: "https://github.com/khushi1047/VOCIFYX",
  live: null,
  tagline: "A SwiftUI word game that makes vocabulary learning fun with hints, scoring, and interactive visuals.",
  stack: ["Swift", "SwiftUI", "UIKit", "UserDefaults"],
},

  {
    name: "StoreIt",
    image: "/storeit.png",
    github: "https://github.com/khushi1047/StoreIt",
    live: "https://storeit-yj6j.onrender.com",
    tagline: "A fast and secure cloud storage platform with smart syncing.",
    stack: ["Next.js", "TypeScript", "Appwrite"],
  },
  {
    name: "Taskify",
    image: "/taskify.png",
    github: "https://github.com/khushi1047/Taskify",
    live: null,
    tagline: "A scalable task manager built with secure microservices.",
    stack: ["Java", "Spring Boot", "MySQL", "REST"],
  },
  {
    name: "YTLinkMate",
    image: "/chrome.png",
    github: "https://github.com/khushi1047/YT-LINKMATE",
    live: null,
    tagline: "Save and retrieve YouTube links from closed tabs instantly.",
    stack: ["JavaScript", "Chrome APIs", "HTML", "CSS"],
  },
  {
  name: "Fitness Tracker",
  image: "/fitness.png",
  github: "https://github.com/khushi1047/FITNESS_TRACKER",
  live: null,
  tagline: "A responsive web-based fitness tracker that guides users with workout plans, activity tracking, and progress visualization.",
  stack: ["HTML", "CSS", "Tailwind", "JavaScript"],
},


];

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="mb-6 text-3xl font-bold text-white sm:text-4xl opacity-0 animate-fade-in-up">
        Featured Work
      </h1>

      <p className="mb-10 text-slate-400 max-w-2xl opacity-0 animate-fade-in-up animation-delay-100">
        A collection of projects where I’ve focused on clean design, real usability, and solid engineering.
      </p>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <article
            key={project.name}
            className={`glass rounded-2xl overflow-hidden opacity-0 animate-fade-in-up 
              transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-violet-500/10
              ${i === 0 ? "animation-delay-200" : i === 1 ? "animation-delay-300" : "animation-delay-400"}`}
          >
            {/* Project Image */}
            <div className="relative h-44 w-full">
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">
                  {project.name}
                </h2>

                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-violet-400"
                  >
                    <Github size={20} />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-violet-400"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <p className="mb-4 text-slate-400 text-sm leading-relaxed">
                {project.tagline}
              </p>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-violet-400 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
