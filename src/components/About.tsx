import SectionWrapper from "./SectionWrapper";

export default function About() {
  return (
    <SectionWrapper id="about" bg="alt">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Text Column */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
            About Me
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
            Turning ideas into{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              visual masterpieces
            </span>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            <p>
              Hey! I'm <strong className="text-[var(--color-text)]">Arafat</strong> — a
              passionate graphic designer with over a decade of experience helping
              brands find their visual voice. I believe great design isn't just
              about looking good — it's about communicating, persuading, and
              creating lasting emotional connections.
            </p>
            <p>
              I've worked with startups, established companies, and agencies across
              industries — from fintech and fashion to food and fitness. Every
              project is a chance to tell a unique story through thoughtful design.
            </p>
            <p>
              When I'm not pushing pixels, you'll find me exploring typography
              rabbit holes, mentoring aspiring designers, or sketching ideas for my
              next passion project.
            </p>
          </div>

          {/* Skill Tags */}
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "Logo Design",
              "Brand Strategy",
              "UI/UX Design",
              "Typography",
              "Packaging",
              "Motion Graphics",
              "Adobe Creative Suite",
              "Figma",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Visual Column — Abstract Design Element */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Main Card */}
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-lg sm:p-8">
            {/* Abstract shapes */}
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gradient-to-br from-indigo-400/20 to-purple-400/20 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-gradient-to-tr from-pink-400/20 to-rose-400/20 blur-3xl" />

            <div className="relative space-y-4">
              {/* Avatar Placeholder */}
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl font-bold text-white shadow-lg shadow-indigo-500/25">
                  A
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-text)]">Arafat</h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Senior Graphic Designer
                  </p>
                </div>
              </div>

              {/* Quote Card */}
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
                <p className="text-sm italic leading-relaxed text-[var(--color-text-secondary)]">
                  "Design is the silent ambassador of your brand. Every pixel,
                  every curve, every color tells your story before you say a
                  single word."
                </p>
              </div>

              {/* Mini Stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Projects", value: "150+" },
                  { label: "Clients", value: "80+" },
                  { label: "Awards", value: "15" },
                  { label: "Countries", value: "22" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 text-center"
                  >
                    <div className="text-lg font-bold text-[var(--color-accent)]">
                      {item.value}
                    </div>
                    <div className="text-xs text-[var(--color-text-secondary)]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
