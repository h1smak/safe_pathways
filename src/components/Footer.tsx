import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white no-underline mb-4" aria-label="SafePathways home">
              <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="15" fill="white" fillOpacity="0.15" />
                <path d="M8 22 Q12 10, 16 14 Q20 18, 24 10" stroke="#ffdca6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <circle cx="8" cy="22" r="2" fill="#fadcc4" />
                <circle cx="24" cy="10" r="2" fill="#e2de80" />
              </svg>
              <span className="font-heading font-bold text-xl">SafePathways</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Explore</h3>
            <ul className="space-y-2">
              {[
                { path: '/about', label: t('nav.about') },
                { path: '/cities', label: t('nav.caseStudies') },
                { path: '/results', label: t('nav.results') },
                { path: '/news', label: t('nav.news') },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/70 hover:text-white transition-colors text-sm no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Participate */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Participate</h3>
            <ul className="space-y-2">
              {[
                { path: '/get-involved', label: t('nav.getInvolved') },
                { path: '/partners', label: t('nav.partners') },
                { path: '/contact', label: t('nav.contact') },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/70 hover:text-white transition-colors text-sm no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & social */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Connect</h3>
            <div className="flex gap-3 mb-4">
              {/* TODO: Replace with actual social links */}
              {['Twitter/X', 'LinkedIn', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-sm font-semibold"
                  aria-label={`Follow us on ${social}`}
                >
                  {social[0]}
                </a>
              ))}
            </div>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-white/70 hover:text-white transition-colors text-sm no-underline">
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-white/70 hover:text-white transition-colors text-sm no-underline">
                  {t('footer.cookies')}
                </Link>
              </li>
              <li>
                <Link to="/accessibility" className="text-white/70 hover:text-white transition-colors text-sm no-underline">
                  {t('footer.accessibility')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* EU Funding acknowledgement */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row items-start gap-4">
            {/* TODO: Replace with actual EU emblem image */}
            <div className="w-16 h-12 bg-white/10 rounded-lg flex items-center justify-center shrink-0" aria-label="European Union emblem">
              <span className="text-2xl" aria-hidden="true">🇪🇺</span>
            </div>
            <p className="text-white/60 text-xs leading-relaxed">
              {t('footer.fundingText')}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-white/50 text-xs">
            {t('footer.copyright', { year })}
          </p>
        </div>
      </div>
    </footer>
  );
}
