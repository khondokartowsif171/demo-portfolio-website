export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#"
              className="text-xl font-bold tracking-tight text-[var(--color-text)]"
            >
              Arafat<span className="text-[var(--color-accent)]">.</span>Design
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Premium graphic design that elevates your brand and drives real
              business results.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-text)]">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2">
              {["About", "Portfolio", "Services", "Pricing"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-text)]">
              Services
            </h4>
            <ul className="mt-3 space-y-2">
              {[
                "Brand Identity",
                "UI/UX Design",
                "Packaging",
                "Motion Graphics",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-text)]">
              Get in Touch
            </h4>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="mailto:hello@arafatsdesign.com"
                  className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                >
                  hello@arafatsdesign.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801715787649"
                  className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                >
                  +880 1715-787649
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-center text-sm text-[var(--color-text-secondary)]">
          <p>&copy; {currentYear} Arafat's Design. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
