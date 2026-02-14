import Section from "../components/Section.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import ErrorFallback from "../components/ErrorFallback.jsx";
import useContent from "../hooks/useContent.js";
import emptyContent from "../utils/contentDefaults.js";

const Home = () => {
  const { content, loading, error, reload } = useContent();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorFallback message={error} onRetry={reload} />;
  }

  const safeContent = content || emptyContent;
  const heroTitle = safeContent.heroText?.trim() || emptyContent.heroText;
  const amenities = Array.isArray(safeContent.amenities)
    ? safeContent.amenities
    : [];
  const faqs = Array.isArray(safeContent.faqs) ? safeContent.faqs : [];

  return (
    <div className="pb-16">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-amber-700/80">
            Curated living, elevated every day
          </p>
          <h1 className="font-display text-4xl text-slate-900 sm:text-5xl lg:text-6xl">
            {heroTitle}
          </h1>
          <p className="max-w-2xl text-base text-slate-600 sm:text-lg">
            Experience resort-inspired residences with serene landscapes,
            curated amenities, and effortless connectivity to the heart of the
            city.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="rounded-full bg-amber-700 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white transition hover:-translate-y-0.5 hover:bg-amber-800"
            >
              Request a Tour
            </button>
            <button
              type="button"
              className="rounded-full border border-amber-700 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-amber-800 transition hover:-translate-y-0.5 hover:bg-amber-700 hover:text-white"
            >
              Download Brochure
            </button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Residences", value: "420+" },
            { label: "Green Spaces", value: "8 Acres" },
            { label: "Amenities", value: "30+" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-amber-100 bg-white/90 p-6 shadow-lg shadow-amber-100/70 transition hover:-translate-y-1"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-amber-700">
                {stat.label}
              </p>
              <p className="font-display text-3xl text-slate-900">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Section
        id="overview"
        title="Project Overview"
        subtitle="The vision"
        className="bg-white/60"
      >
        <p className="max-w-3xl text-base text-slate-600 sm:text-lg">
          {safeContent.projectOverview?.trim() ||
            "A refined residential address crafted for families who value elegant design, wellness, and an effortless city lifestyle."}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Double-height arrival lobby",
            "Wellness spa and yoga studio",
            "Signature rooftop lounge",
            "Private garden courtyards",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-white p-4 text-sm text-slate-700 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-amber-600" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="connectivity"
        title="Connectivity"
        subtitle="Your city, closer"
      >
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <p className="text-base text-slate-600 sm:text-lg">
            {safeContent.connectivity?.trim() ||
              "Minutes from business districts, leading schools, and cultural destinations, with seamless access to transit corridors and the expressway."}
          </p>
          <div className="rounded-3xl border border-amber-100 bg-white/90 p-6 shadow-lg shadow-amber-100/70">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700">
              Commute Highlights
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>10 min to city center</li>
              <li>15 min to international airport</li>
              <li>5 min to rapid transit</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section
        id="amenities"
        title="Amenities"
        subtitle="Designed for living"
        className="bg-white/60"
      >
        {amenities.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-amber-200 bg-amber-50/60 p-6 text-sm text-slate-600">
            Amenities are being curated. Check back soon for the full list of
            lifestyle features.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity, index) => (
              <div
                key={`${amenity.title}-${index}`}
                className="rounded-3xl border border-amber-100 bg-white p-6 shadow-lg shadow-amber-100/70 transition hover:-translate-y-1"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-amber-700">
                  {amenity.title}
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section id="about" title="About Us" subtitle="Our story">
        <p className="max-w-3xl text-base text-slate-600 sm:text-lg">
          {safeContent.aboutUs?.trim() ||
            "Prime Realty crafts future-forward addresses through thoughtful architecture, sustainable planning, and a hospitality-first approach to resident care."}
        </p>
      </Section>

      <Section
        id="updates"
        title="Construction Updates"
        subtitle="Progress tracker"
        className="bg-white/60"
      >
        <div className="rounded-3xl border border-amber-100 bg-white p-6 text-sm text-slate-600 shadow-lg shadow-amber-100/70">
          {safeContent.constructionUpdates?.trim() ||
            "Foundation and podium levels are complete. Tower structures are in active progress with handover projected for early next year."}
        </div>
      </Section>

      <Section id="faqs" title="FAQs" subtitle="Know before you visit">
        {faqs.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-amber-200 bg-amber-50/60 p-6 text-sm text-slate-600">
            We are collecting the most common questions. Reach out if you need
            anything specific.
          </div>
        ) : (
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={`${faq.question}-${index}`}
                className="group rounded-3xl border border-amber-100 bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">
                  <span className="transition group-open:text-amber-700">
                    {faq.question}
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
};

export default Home;
