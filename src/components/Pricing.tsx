import SectionWrapper from "./SectionWrapper";
import { pricingPlans } from "@/data/pricing";
import { cn } from "@/utils/cn";

export default function Pricing() {
  return (
    <SectionWrapper id="pricing" bg="default">
      {/* Header */}
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          Pricing
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
          Simple,{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Transparent
          </span>{" "}
          Pricing
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-[var(--color-text-secondary)]">
          No hidden fees. No surprises. Choose the plan that fits your needs and
          let's create something amazing together.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-8 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 sm:p-8",
              plan.popular
                ? "border-[var(--color-accent)] bg-[var(--color-surface)] shadow-lg shadow-indigo-500/15"
                : "border-[var(--color-border)] bg-[var(--color-surface)] hover:shadow-lg hover:shadow-indigo-500/10",
            )}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-accent)] px-4 py-1 text-xs font-semibold text-white shadow-md">
                MOST POPULAR
              </span>
            )}

            <div className="mb-6">
              <h3 className="text-xl font-bold text-[var(--color-text)]">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {plan.tagline}
              </p>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-[var(--color-text)]">
                {plan.price}
              </span>
              <span className="ml-2 text-sm text-[var(--color-text-secondary)]">
                {plan.period}
              </span>
            </div>

            {/* Features */}
            <ul className="mb-8 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <a
              href="#contact"
              className={cn(
                "block rounded-xl px-6 py-3 text-center text-sm font-semibold transition-all",
                plan.popular
                  ? "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] hover:shadow-lg"
                  : "border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
              )}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
