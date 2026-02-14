const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Connectivity", href: "#connectivity" },
  { label: "Amenities", href: "#amenities" },
  { label: "About", href: "#about" },
  { label: "Updates", href: "#updates" },
  { label: "FAQs", href: "#faqs" },
];

const SiteLayout = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-b from-amber-50 via-stone-50 to-white text-slate-900">
    <header className="sticky top-0 z-30 border-b border-amber-100/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.35em] text-amber-700">
            Prime Realty
          </span>
          <span className="font-display text-xl">Luxury Residences</span>
        </div>
        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-amber-700"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-full border border-amber-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-800 transition hover:-translate-y-0.5 hover:bg-amber-700 hover:text-white"
        >
          Schedule a Visit
        </button>
      </div>
    </header>
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-[-20%] h-80 w-80 rounded-full bg-amber-100/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-[-10%] h-64 w-64 rounded-full bg-rose-100/60 blur-3xl" />
      {children}
    </main>
    <footer className="border-t border-amber-100/70 bg-white/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg text-slate-900">Prime Realty</p>
          <p className="text-xs uppercase tracking-[0.3em] text-amber-700">
            Crafted urban living
          </p>
        </div>
        <div className="space-y-1 text-xs uppercase tracking-[0.3em]">
          <p>info@primerealty.com</p>
          <p>+1 (555) 239-4478</p>
        </div>
      </div>
    </footer>
  </div>
);

export default SiteLayout;
