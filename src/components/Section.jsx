const Section = ({ id, title, subtitle, children, className = "" }) => (
  <section id={id} className={`scroll-mt-24 py-12 ${className}`}>
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700/80">
          {subtitle}
        </p>
        <h2 className="font-display text-3xl text-slate-900 sm:text-4xl">
          {title}
        </h2>
      </div>
      {children}
    </div>
  </section>
);

export default Section;
