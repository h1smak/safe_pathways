import { useTranslation } from 'react-i18next';
import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
}

export default function Tabs({ tabs, defaultTab }: TabsProps) {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState(defaultTab || tabs[0]?.id);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2 mb-8"
        role="tablist"
        aria-label={t('ui.contentSections')}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeId === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveId(tab.id)}
            className={`px-5 py-2.5 rounded-xl font-heading font-semibold text-sm transition-all duration-200 cursor-pointer ${
              activeId === tab.id
                ? 'bg-primary text-white shadow-md'
                : 'bg-white text-navy hover:bg-secondary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tabs.map(
          (tab) =>
            tab.id === activeId && (
              <motion.div
                key={tab.id}
                role="tabpanel"
                id={`panel-${tab.id}`}
                aria-labelledby={`tab-${tab.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {tab.content}
              </motion.div>
            )
        )}
      </AnimatePresence>
    </div>
  );
}
