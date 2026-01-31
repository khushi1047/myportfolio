import ContactIcons from "./ContactIcons";

export default function Footer() {
  return (
    <footer className="glass-strong border-t border-white/10 py-8">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="mb-4 text-sm font-medium text-slate-300">
          Khushi — Developer
        </p>
        <ContactIcons />
        <p className="mt-4 text-xs text-slate-500">
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
