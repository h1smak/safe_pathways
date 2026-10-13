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
    <footer className="bg-[#1a1f2e] text-white" role="contentinfo" id="brx-footer">
      {/* ── Main footer ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-20">
          {/* Left: Brand + tagline + CTA */}
          <div className="max-w-lg">
            <Link
              to="/"
              className="flex items-center gap-3 text-white no-underline mb-5 group"
              aria-label="SafePathways home"
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 32 32"
                aria-hidden="true"
                className="shrink-0"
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
              <span className="font-heading font-bold text-xl tracking-tight">SafePathways</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {t('footer.tagline')}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold no-underline transition-all duration-200 border border-white/10 hover:border-white/20"
            >
              {t('nav.contact')}
              <svg
                width="16"
                height="16"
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
          <div className="flex flex-col sm:flex-row gap-12 sm:gap-16">
            {/* Navigation */}
            <div>
              <ul className="space-y-3">
                {navLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-white/60 hover:text-white transition-colors text-sm no-underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <ul className="space-y-3 mb-6">
                <li>
                  <a
                    href="mailto:info@safepathways.eu"
                    className="text-white/60 hover:text-white transition-colors text-sm no-underline flex items-center gap-2"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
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
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Follow us on Facebook"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Follow us on LinkedIn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-16 h-11 bg-[#003399] rounded flex items-center justify-center shrink-0" aria-label="European Union emblem">
              <svg width="32" height="22" viewBox="0 0 32 22" aria-hidden="true">
                {/* Simplified EU flag */}
                <rect width="32" height="22" rx="2" fill="#003399" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                  <text
                    key={angle}
                    x={16 + 7 * Math.cos((angle - 90) * Math.PI / 180)}
                    y={11 + 7 * Math.sin((angle - 90) * Math.PI / 180)}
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
            <p className="text-white/40 text-xs leading-relaxed">
              {t('footer.fundingText')}
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/40 text-xs">
              Copyright © {year}, SafePathways
            </p>
            <Link
              to="/privacy"
              className="text-white/40 hover:text-white/70 text-xs no-underline transition-colors"
            >
              {t('footer.privacy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
