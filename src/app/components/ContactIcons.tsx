"use client";

import {
  Mail,
  Phone,
  Linkedin,
  Github,
} from "lucide-react";

const links = [
  {
    href: "mailto:khushiban18543@gmail.com",
    label: "Email",
    icon: Mail,
    external: false,
  },
  {
    href: "tel:+XXXXXXXXXX",
    label: "Phone",
    icon: Phone,
    external: false,
  },
  {
    href: "https://linkedin.com/in/khushi-bansal-a8895b32a",
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
  {
    href: "https://github.com/khushi1047",
    label: "GitHub",
    icon: Github,
    external: true,
  },
];

export default function ContactIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {links.map(({ href, label, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(external
            ? {
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {})}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-400 backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:border-violet-500/50 hover:bg-violet-500/20 hover:text-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-[#050508]"
        >
          <Icon size={20} strokeWidth={2} />
        </a>
      ))}
    </div>
  );
}
