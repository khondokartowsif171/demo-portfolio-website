import SectionWrapper from "./SectionWrapper";
import { services } from "@/data/services";

export default function Services() {
  return (
    <SectionWrapper id="services" bg="alt">
      {/* Header */}
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          Services
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
          What I{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Deliver
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-[var(--color-text-secondary)]">
          End-to-end design services tailored to elevate your brand across every
          touchpoint.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.id}
            className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-8"
          >
            {/* Icon */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-2xl transition-transform duration-300 group-hover:scale-110">
              {service.icon}
            </div>

            {/* Title & Description */}
            <h3 className="text-xl font-bold text-[var(--color-text)]">
              {service.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {service.description}
            </p>

            {/* Highlights */}
            <ul className="mt-4 space-y-2">
              {service.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]"
                >
                  <svg
                    className="h-4 w-4 flex-shrink-0 text-[var(--color-accent)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
