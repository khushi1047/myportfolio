import { Code, Cpu, Globe, Cloud, Database, Wrench } from "lucide-react";

export const metadata = {
  title: "Skills | Khushi",
  description: "Technical skills of Khushi Bansal.",
};

const skillGroups = [
  {
    icon: Code,
    title: "Programming",
    items: "C, C++, Java, Python, JavaScript, TypeScript",
  },
  {
    icon: Cpu,
    title: "CS Fundamentals",
    items:
      "Data Structures and Algorithms, OOPS, Computer Networks, Operating Systems, DBMS",
  },
  {
    icon: Globe,
    title: "Web & Backend",
    items: "React.js, Next.js, Node.js, Express.js, REST APIs",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    items:
      "AWS (EC2, S3, VPC), Docker (Dockerfile, Images, Containers), CI/CD Pipelines using GitHub Actions, Appwrite",
  },
  {
    icon: Database,
    title: "Databases",
    items: "MongoDB, MySQL, PostgreSQL, Redis",
  },
  {
    icon: Wrench,
    title: "Tools",
    items: "Git, GitHub, Postman, VS Code, Chrome DevTools",
  },
];

export default function SkillsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl opacity-0 animate-fade-in-up">
        Skills
      </h1>

      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map(({ icon: Icon, title, items }, i) => (
          <article
            key={title}
            className={`glass rounded-2xl p-5 opacity-0 animate-fade-in-up transition-shadow hover:shadow-lg hover:shadow-violet-500/5 ${i === 0 ? "animation-delay-100" : i === 1 ? "animation-delay-200" : i === 2 ? "animation-delay-300" : i === 3 ? "animation-delay-400" : i === 4 ? "animation-delay-500" : "animation-delay-600"}`}
          >
            <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-white">
              <Icon size={20} className="text-violet-400" />
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">{items}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
