import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { languages } from '../i18n';
import BrandLogo from './BrandLogo';
import { siteFeatures } from '../config/siteFeatures';

const navItems = [
  { path: '/', labelKey: 'nav.about' },
  { path: '/cities', labelKey: 'nav.caseStudies' },
  { path: '/partners', labelKey: 'nav.partners' },
  { path: '/news', labelKey: 'nav.news' },
  { path: '/contact', labelKey: 'nav.contact' },
];

export default function Header() {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  // Detect scroll for sticky effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const currentLang = languages.find((l) => l.code === i18n.resolvedLanguage) || languages[0];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('ui.skip')}
      </a>
      <header
        className={`sticky top-0 z-50 bg-white border-b border-gray-100 transition-shadow duration-300 ${scrolled ? 'shadow-sm' : ''
          }`}
        role="banner"
      >
        <nav
          className="mx-auto flex h-16 min-w-0 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6 md:h-20 lg:px-8"
          aria-label={t('ui.mainNav')}
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center no-underline shrink-0 group py-1"
            aria-label={t('ui.home')}
          >
            <BrandLogo
              className="block h-auto w-[140px] max-w-full sm:w-[190px] md:w-[220px] transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition-colors no-underline ${isActive
                      ? 'bg-secondary text-primary font-semibold'
                      : 'text-navy hover:bg-secondary/40 hover:text-primary'
                    }`
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side: language switcher + mobile hamburger */}
          <div className={`items-center gap-2 ${siteFeatures.multilingual ? 'flex' : 'flex lg:hidden'}`}>
            {/* Language switcher */}
            {siteFeatures.multilingual && <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-navy hover:bg-secondary/40 transition-colors cursor-pointer"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label={`${t('nav.languageSwitcher')}: ${currentLang.label}`}
              >
                <img
                  src={currentLang.flag}
                  alt=""
                  className="w-4 h-4 rounded-full object-cover shrink-0 shadow-2xs"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{currentLang.code.toUpperCase()}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${langOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    role="listbox"
                    className="absolute right-0 mt-1 w-44 bg-white rounded-xl shadow-lg border border-secondary overflow-hidden z-50"
                  >
                    {languages.map((lang) => (
                      <li key={lang.code}>
                        <button
                          role="option"
                          aria-selected={i18n.resolvedLanguage === lang.code}
                          onClick={() => {
                            i18n.changeLanguage(lang.code);
                            setLangOpen(false);
                          }}
                          className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 hover:bg-secondary-light transition-colors cursor-pointer ${i18n.resolvedLanguage === lang.code ? 'bg-secondary font-semibold text-primary' : 'text-navy'
                            }`}
                        >
                          <img
                            src={lang.flag}
                            alt=""
                            className="w-4 h-4 rounded-full object-cover shrink-0 shadow-2xs"
                            aria-hidden="true"
                          />
                          <span>{lang.label}</span>
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-navy hover:bg-secondary/40 transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? t('ui.closeNav') : t('ui.openNav')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-white border-t border-secondary"
            >
              <nav className="px-4 py-4 space-y-1" aria-label={t('ui.mobileNav')}>
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-base font-medium transition-colors no-underline ${isActive
                        ? 'bg-secondary text-primary font-semibold'
                        : 'text-navy hover:bg-secondary-light'
                      }`
                    }
                  >
                    {t(item.labelKey)}
                  </NavLink>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
