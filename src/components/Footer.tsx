import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import BrandLogo from './BrandLogo';
import { CONTACT_CONFIG } from '../config/contact';
import { resolveAssetUrl } from '../utils/assets';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary-light text-navy border-t border-secondary" role="contentinfo" id="brx-footer">
      {/* ── Main footer ── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-12 lg:gap-24">
          {/* Left: Brand + tagline + CTA */}
          <div className="max-w-xl">
            <Link
              to="/"
              className="inline-block no-underline mb-5 group"
              aria-label={t('ui.home')}
            >
              <BrandLogo className="h-12 sm:h-14 md:h-16 w-auto transition-transform duration-200 group-hover:scale-105" />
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

          {/* Right: Get in Touch */}
          <div className="min-w-0">
            <div>
              <h2 className="font-heading font-bold text-lg text-navy mb-2 tracking-tight">
                {t('footer.getInTouch')}
              </h2>
              <p className="mb-4 max-w-sm text-base leading-relaxed text-navy-light">
                {t('footer.contactText')}
              </p>
              <a
                href={'mailto:' + CONTACT_CONFIG.projectLeaderEmail}
                className="inline-flex min-h-11 max-w-full items-center gap-3 text-base font-medium text-navy-light underline decoration-secondary underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span className="min-w-0 break-all">{CONTACT_CONFIG.projectLeaderEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── EU Funding bar ── */}
      <div className="border-t border-secondary bg-secondary/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-wrap items-center gap-3 sm:gap-6">
              <a href="https://dutpartnership.eu/projects/safepathways">
                <img
                  src={resolveAssetUrl('dut_logo.svg')}
                  alt="Driving Urban Transitions"
                  className="h-11 w-auto shrink-0 rounded-md shadow-xs object-contain bg-white px-2 py-1"
                />
              </a>
              <div
                className="w-16 h-11 bg-[#003399] rounded-md shadow-xs flex items-center justify-center shrink-0"
                aria-label={t('ui.euEmblem')}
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
              <img
                src={resolveAssetUrl('images/partners/miciu.png')}
                alt="Ministerio de Ciencia, Innovación y Universidades"
                className="h-12 w-auto max-w-full object-contain"
              />
              <img
                src={resolveAssetUrl('images/partners/aei.png')}
                alt="Agencia Estatal de Investigación"
                className="h-16 w-auto max-w-full object-contain"
              />
            </div>
            <p className="text-navy-light text-sm leading-relaxed max-w-4xl">
              {t('footer.fundingText')}
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-secondary bg-secondary/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-navy-light">
            <p>
              {t('footer.copyright', { year })}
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
