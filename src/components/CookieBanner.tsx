import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const COOKIE_KEY = 'safepathways_cookies_accepted';

export default function CookieBanner() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(COOKIE_KEY);
    if (!accepted) {
      // Delay to avoid layout shift on page load
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_KEY, 'true');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4"
          role="dialog"
          aria-label={t('ui.consent')}
        >
          <div className="mx-auto max-w-4xl bg-white rounded-2xl shadow-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 border border-secondary">
            <p className="text-sm text-navy flex-1">
              {t('cookie.message')}
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/cookies"
                className="text-sm text-primary hover:text-primary-dark font-medium"
              >
                {t('cookie.learnMore')}
              </Link>
              <button
                onClick={accept}
                className="px-5 py-2 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors cursor-pointer"
              >
                {t('cookie.accept')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
