import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const navLinks = [
    { path: '/', label: t('nav.about') },
    { path: '/cities', label: t('nav.caseStudies') },
    { path: '/news', label: t('nav.news') },
    { path: '/partners', label: t('nav.partners') },
    { path: '/contact', label: t('nav.contact') },
  ];

  return (
    <footer className="bg-[#edf5fa] text-navy border-t border-[#d0e3f0]" role="contentinfo" id="brx-footer">
      {/* ── Main footer ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_auto] gap-12 lg:gap-24">
          {/* Left: Brand + tagline + CTA */}
          <div className="max-w-xl">
            <Link
              to="/"
              className="flex items-center gap-3 text-navy no-underline mb-5 group inline-flex"
              aria-label="SafePathways home"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 32 32"
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:scale-105"
              >
                <circle cx="16" cy="16" r="15" fill="#4680ad" />
                <path
                  d="M8 22 Q12 10, 16 14 Q20 18, 24 10"
                  stroke="#ffdca6"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="8" cy="22" r="2" fill="#fadcc4" />
                <circle cx="24" cy="10" r="2" fill="#e2de80" />
              </svg>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-navy">
                SafePathways
              </span>
            </Link>
            <p className="text-navy-light text-base leading-relaxed mb-7 max-w-lg">
              {t('footer.tagline')}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white hover:text-white text-base font-semibold no-underline shadow-sm hover:shadow transition-all duration-200"
            >
              {t('nav.contact')}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Right: Nav links + Contact info */}
          <div className="flex flex-col sm:flex-row gap-12 sm:gap-20">
            {/* Navigation */}
            <div>
              <h3 className="font-heading font-bold text-lg text-navy mb-5 tracking-tight">
                {t('footer.navigation', 'Navigation')}
              </h3>
              <ul className="space-y-3.5">
                {navLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-navy/80 hover:text-primary transition-all duration-300 ease-out text-base font-medium no-underline inline-block hover:translate-x-1.5"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get in Touch */}
            <div>
              <h3 className="font-heading font-bold text-lg text-navy mb-5 tracking-tight">
                {t('footer.getInTouch', 'Get in Touch')}
              </h3>
              <ul className="space-y-3.5 mb-7">
                <li>
                  <a
                    href="mailto:info@safepathways.eu"
                    className="text-navy/80 hover:text-primary transition-all duration-300 ease-out text-base font-medium no-underline flex items-center gap-2.5 hover:translate-x-1"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="shrink-0 text-primary"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    info@safepathways.eu
                  </a>
                </li>
              </ul>

              {/* Social icons */}
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white border border-[#d0e3f0] text-primary hover:bg-primary hover:text-white hover:border-primary flex items-center justify-center transition-all duration-300 ease-out shadow-xs hover:-translate-y-0.5 hover:shadow-sm"
                  aria-label="Follow us on Facebook"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white border border-[#d0e3f0] text-primary hover:bg-primary hover:text-white hover:border-primary flex items-center justify-center transition-all duration-300 ease-out shadow-xs hover:-translate-y-0.5 hover:shadow-sm"
                  aria-label="Follow us on LinkedIn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── EU Funding bar ── */}
      <div className="border-t border-[#d0e3f0] bg-[#e6f1f8]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div
              className="w-16 h-11 bg-[#003399] rounded-md shadow-xs flex items-center justify-center shrink-0"
              aria-label="European Union emblem"
            >
              <svg width="34" height="24" viewBox="0 0 32 22" aria-hidden="true">
                <rect width="32" height="22" rx="2" fill="#003399" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                  <text
                    key={angle}
                    x={16 + 7 * Math.cos(((angle - 90) * Math.PI) / 180)}
                    y={11 + 7 * Math.sin(((angle - 90) * Math.PI) / 180)}
                    fill="#FFCC00"
                    fontSize="4"
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    ★
                  </text>
                ))}
              </svg>
            </div>
            <p className="text-navy-light text-sm leading-relaxed max-w-4xl">
              {t('footer.fundingText')}
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-[#d0e3f0] bg-[#e1edf5]/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-navy-light">
            <p>
              Copyright © {year}, SafePathways
            </p>
            <Link
              to="/privacy"
              className="text-navy-light hover:text-primary text-sm font-medium no-underline transition-colors"
            >
              {t('footer.privacy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
