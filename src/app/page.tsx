import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ContactIcons from "./components/ContactIcons";

export default function Home() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col items-center gap-10 text-center lg:flex-row lg:items-start lg:gap-16 lg:text-left">
        <div className="flex-shrink-0 opacity-0 animate-fade-in-up">
          <div className="relative h-40 w-40 overflow-hidden rounded-full shadow-2xl shadow-violet-500/20 ring-2 ring-white/10 transition-transform hover:scale-105 lg:h-52 lg:w-52 ">
            <div className="relative h-full w-full animate-float animation-delay-2500">
              <Image
              src="/avatar.png"
              alt="Khushi"
              fill
              sizes="(max-width: 1024px) 160px, 208px"
              className="object-cover object-top"
              priority
            />
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl opacity-0 animate-fade-in-up animation-delay-100">
            Hi, I&apos;m <span className="text-violet-400">Khushi</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-400 opacity-0 animate-fade-in-up animation-delay-200">
          Full-stack developer crafting fast, intuitive, and scalable digital experiences — and when I’m not building products, you’ll probably find me trekking through quiet mountain trails, chasing calm and clarity.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start opacity-0 animate-fade-in-up animation-delay-300">
            <Link
              href="/about-me"
              className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all duration-200 hover:scale-105 hover:bg-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-[#050508]"
            >
              About Me
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white/10 hover:text-white"
            >
              View Projects
            </Link>
          </div>
          <div className="pt-4 opacity-0 animate-fade-in-up animation-delay-400">
            <p className="mb-3 text-sm font-medium text-slate-400">
              Connect with me
            </p>
            <ContactIcons />
          </div>
        </div>
      </div>
    </section>
  );
}
