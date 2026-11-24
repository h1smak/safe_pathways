import { useTranslation } from 'react-i18next';
import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { geoMercator, geoPath, geoGraticule10 } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { GeometryCollection } from 'topojson-specification';
import worldTopo from 'world-atlas/countries-110m.json';
import { cities, type CityData } from '../content/cities';
import CityImage from './CityImage';
import { resolveAssetUrl } from '../utils/assets';

const FLAG_EU = resolveAssetUrl('flags/eu.svg');
const FLAG_TW = resolveAssetUrl('flags/tw.png');

/* ════════════════════════════════════════════════════════════
   SafePathways Design System Tokens
   ════════════════════════════════════════════════════════════ */
const PALETTE = {
  ocean:      '#ddf0fb',  // --color-secondary-light
  oceanDeep:  '#c2e2f6',  // --color-secondary
  land:       '#f8f2e0',  // --color-cream
  landEdge:   '#dfd8be',  // coastline stroke
  border:     '#d4e5f0',  // internal sovereign border
  graticule:  '#b9d9ee',  // lat/long grid lines
  navy:       '#1f3a52',  // --color-navy
  navyLight:  '#2c506e',  // --color-navy-light
  primary:    '#4680ad',  // --color-primary
  secondary:  '#c2e2f6',  // --color-secondary
  white:      '#ffffff',
};

/** Distinct, brand-harmonized pin colors for 100% legibility on cream land */
const CITY_PIN_COLORS: Record<string, string> = {
  riga:      '#3f78a2', // Baltic ocean primary blue
  rotterdam: '#68962c', // Active mobility green
  barcelona: '#e06634', // Mediterranean terracotta
  taipei:    '#d6453d', // Lantern crimson
};

/* ════════════════════════════════════════════════════════════
   Natural Earth TopoJSON Foundation
   ════════════════════════════════════════════════════════════ */
const countriesFC = feature(
  worldTopo,
  worldTopo.objects.countries as GeometryCollection,
);
const bordersMesh = mesh(
  worldTopo,
  worldTopo.objects.countries as GeometryCollection,
  (a, b) => a !== b,
);
const graticule = geoGraticule10();

/* ════════════════════════════════════════════════════════════
   Region Projections & Viewports
   Strictly focused on the study regions (Europe and East Asia).
   50 / 50 dual card split with regional geographic context.
   ════════════════════════════════════════════════════════════ */

// 1. Dual-view Europe (Left Card: 480 x 440)
const EU_DUAL_W = 480;
const EU_DUAL_H = 440;
const euDualProj = geoMercator()
  .center([11, 49.5])
  .scale(680)
  .translate([EU_DUAL_W / 2, EU_DUAL_H / 2]);
const euDualPathGen = geoPath(euDualProj);

// 2. Dual-view East Asia (Right Card: 480 x 440)
// Displays Taiwan, Japan, Korea, China, Philippines
const TW_DUAL_W = 480;
const TW_DUAL_H = 440;
const twDualProj = geoMercator()
  .center([122, 28])
  .scale(500)
  .translate([TW_DUAL_W / 2, TW_DUAL_H / 2]);
const twDualPathGen = geoPath(twDualProj);

// 3. Full-width Europe (960 x 440)
const FULL_W = 960;
const FULL_H = 440;
const euFullProj = geoMercator()
  .center([12, 50.0])
  .scale(840)
  .translate([FULL_W / 2, FULL_H / 2]);
const euFullPathGen = geoPath(euFullProj);

// 4. Full-width East Asia (960 x 440)
const twFullProj = geoMercator()
  .center([122, 28])
  .scale(700)
  .translate([FULL_W / 2, FULL_H / 2]);
const twFullPathGen = geoPath(twFullProj);

/* ════════════════════════════════════════════════════════════
   Pre-compute SVG vector paths at module load
   ════════════════════════════════════════════════════════════ */
function buildPathData(pathGen: ReturnType<typeof geoPath>) {
  return {
    countries: countriesFC.features
      // Some Natural Earth features have no country ID. Use their original
      // dataset index so keys remain unique and stable across projections.
      .map((f, index) => ({
        id: f.id != null ? `country-${f.id}` : `feature-${index}`,
        d: pathGen(f) ?? '',
      }))
      .filter((p) => p.d.length > 0),
    borders: pathGen(bordersMesh) ?? '',
    graticule: pathGen(graticule) ?? '',
  };
}

const EU_DUAL_PATHS = buildPathData(euDualPathGen);
const TW_DUAL_PATHS = buildPathData(twDualPathGen);
const EU_FULL_PATHS = buildPathData(euFullPathGen);
const TW_FULL_PATHS = buildPathData(twFullPathGen);

/* ════════════════════════════════════════════════════════════
   Projected City Points
   ════════════════════════════════════════════════════════════ */
const EUROPE_SLUGS = ['barcelona', 'rotterdam', 'riga'];
const TAIWAN_SLUGS = ['taipei'];

interface ProjectedCity {
  city: CityData;
  pinColor: string;
  x: number;
  y: number;
}

function projectCity(
  city: CityData,
  proj: ReturnType<typeof geoMercator>,
): ProjectedCity {
  const p = proj([city.lng, city.lat]) ?? [0, 0];
  return {
    city,
    pinColor: CITY_PIN_COLORS[city.slug] ?? city.color,
    x: p[0],
    y: p[1],
  };
}

const EU_DUAL_CITIES = cities
  .filter((c) => EUROPE_SLUGS.includes(c.slug))
  .map((c) => projectCity(c, euDualProj));

const TW_DUAL_CITIES = cities
  .filter((c) => TAIWAN_SLUGS.includes(c.slug))
  .map((c) => projectCity(c, twDualProj));

const EU_FULL_CITIES = cities
  .filter((c) => EUROPE_SLUGS.includes(c.slug))
  .map((c) => projectCity(c, euFullProj));

const TW_FULL_CITIES = cities
  .filter((c) => TAIWAN_SLUGS.includes(c.slug))
  .map((c) => projectCity(c, twFullProj));

type ViewMode = 'all' | 'europe' | 'taipei';

interface TooltipState {
  city: CityData;
  pinColor: string;
  x: number;
  y: number;
  containerW: number;
  containerH: number;
  parentW: number;
  parentH: number;
  cardId: string;
}

/* ════════════════════════════════════════════════════════════
   Main Component
   ════════════════════════════════════════════════════════════ */
export default function CaseStudiesMap() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [tip, setTip] = useState<TooltipState | null>(null);
  const leaveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const onCityHover = useCallback(
    (
      city: CityData,
      pinColor: string,
      x: number,
      y: number,
      containerW: number,
      containerH: number,
      cardId: string,
      domContainer?: HTMLDivElement | null,
    ) => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = null;
      }

      const parentW = domContainer?.clientWidth || containerW;
      const parentH = domContainer?.clientHeight || containerH;

      setHoveredSlug(city.slug);
      setTip({
        city,
        pinColor,
        x,
        y,
        containerW,
        containerH,
        parentW,
        parentH,
        cardId,
      });
    },
    [],
  );

  const onCityLeave = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = window.setTimeout(() => {
      setHoveredSlug(null);
      setTip(null);
      leaveTimerRef.current = null;
    }, 150);
  }, []);

  const onTooltipEnter = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const onTooltipLeave = useCallback(() => {
    onCityLeave();
  }, [onCityLeave]);

  const onCityClick = useCallback(
    (city: CityData) => {
      navigate(`/cities/${city.slug}`);
    },
    [navigate],
  );

  return (
    <div className="relative w-full bg-white select-none">
      {/* ───────── Top Control Bar: View Switcher Tabs ───────── */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-secondary/30 bg-gradient-to-r from-cream/40 via-white to-secondary-light/30">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-navy/60 font-heading">
            {t('ui.hubs')}
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-navy font-heading">
            {viewMode === 'all'
              ? t('ui.allLocations')
              : viewMode === 'europe'
                ? t('ui.europeLocations')
                : t('ui.asiaLocations')}
          </h3>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 bg-cream/70 p-1 rounded-xl border border-secondary/30 shadow-2xs">
          <button
            type="button"
            onClick={() => {
              setViewMode('all');
              setTip(null);
            }}
            className={`relative px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'all'
                ? 'text-navy shadow-xs'
                : 'text-navy/70 hover:text-navy'
            }`}
          >
            {viewMode === 'all' && (
              <motion.div
                layoutId="map-tab"
                className="absolute inset-0 bg-white rounded-lg"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <span>🌍</span>
              <span>{t('ui.allHubs')}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewMode('europe');
              setTip(null);
            }}
            className={`relative px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'europe'
                ? 'text-navy shadow-xs'
                : 'text-navy/70 hover:text-navy'
            }`}
          >
            {viewMode === 'europe' && (
              <motion.div
                layoutId="map-tab"
                className="absolute inset-0 bg-white rounded-lg"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <img src={FLAG_EU} alt="" className="w-3.5 h-3.5 rounded-full object-cover shrink-0" aria-hidden="true" />
              <span>{t('ui.europeCount')}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewMode('taipei');
              setTip(null);
            }}
            className={`relative px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'taipei'
                ? 'text-navy shadow-xs'
                : 'text-navy/70 hover:text-navy'
            }`}
          >
            {viewMode === 'taipei' && (
              <motion.div
                layoutId="map-tab"
                className="absolute inset-0 bg-white rounded-lg"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <img src={FLAG_TW} alt="" className="w-3.5 h-3.5 rounded-full object-cover shrink-0" aria-hidden="true" />
              <span>{t('ui.asiaCount')}</span>
            </span>
          </button>
        </div>
      </div>

      {/* ───────── Main Map Canvas (Zero scroll capturing) ───────── */}
      <div className="relative w-full">
        {/* VIEW MODE: ALL (Dual Distinct Side-by-Side Cards) */}
        {viewMode === 'all' && (
          <div className="p-3.5 sm:p-5 bg-cream/40">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
              {/* Left: Europe Distinct Card */}
              <div className="bg-white rounded-2xl border-2 border-primary/30 shadow-sm flex flex-col overflow-hidden transition-all hover:border-primary/50 hover:shadow-md">
                {/* Europe Card Header */}
                <div className="flex items-center justify-between px-3.5 sm:px-4 py-3 bg-gradient-to-r from-primary/10 via-primary/5 to-white border-b border-primary/20">
                  <div className="flex items-center gap-2.5">
                    <img src={FLAG_EU} alt="" className="w-5 h-5 rounded-full object-cover shrink-0 shadow-xs" aria-hidden="true" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-navy font-heading flex items-center gap-1.5">
                        <span>{t('ui.europeHub')}</span>
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-navy-light font-medium">
                        {['riga', 'rotterdam', 'barcelona'].map((slug) => t(`cities.${slug}.name`)).join(' · ')}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-primary text-white shadow-2xs shrink-0">
                    {t('ui.threeLocations')}
                  </span>
                </div>

                {/* Map SVG container */}
                <div
                  data-map-container="true"
                  className="relative w-full overflow-hidden bg-secondary-light/30"
                >
                  <RegionSvg
                    viewBox={`0 0 ${EU_DUAL_W} ${EU_DUAL_H}`}
                    aspectRatio={`${EU_DUAL_W} / ${EU_DUAL_H}`}
                    paths={EU_DUAL_PATHS}
                    cities={EU_DUAL_CITIES}
                    containerW={EU_DUAL_W}
                    containerH={EU_DUAL_H}
                    hoveredSlug={hoveredSlug}
                    onCityHover={(city, pinColor, x, y, cw, ch, domContainer) =>
                      onCityHover(city, pinColor, x, y, cw, ch, 'europe-dual', domContainer)
                    }
                    onCityLeave={onCityLeave}
                    onCityClick={onCityClick}
                  />

                  {/* Tooltip scoped inside Europe card */}
                  <AnimatePresence>
                    {tip && tip.cardId === 'europe-dual' && (
                      <CityTooltip
                        tip={tip}
                        onCityClick={onCityClick}
                        onMouseEnter={onTooltipEnter}
                        onMouseLeave={onTooltipLeave}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right: East Asia Distinct Card */}
              <div className="bg-white rounded-2xl border-2 border-[#d6453d]/30 shadow-sm flex flex-col overflow-hidden transition-all hover:border-[#d6453d]/50 hover:shadow-md">
                {/* East Asia Card Header */}
                <div className="flex items-center justify-between px-3.5 sm:px-4 py-3 bg-gradient-to-r from-[#d6453d]/10 via-[#d6453d]/5 to-white border-b border-[#d6453d]/20">
                  <div className="flex items-center gap-2.5">
                    <img src={FLAG_TW} alt="" className="w-5 h-5 rounded-full object-cover shrink-0 shadow-xs" aria-hidden="true" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-navy font-heading flex items-center gap-1.5">
                        <span>{t('ui.asiaHub')}</span>
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-navy-light font-medium">
                        {t('ui.taipeiRegion')}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#d6453d] text-white shadow-2xs shrink-0">
                    {t('ui.oneLocation')}
                  </span>
                </div>

                {/* Map SVG container */}
                <div
                  data-map-container="true"
                  className="relative w-full overflow-hidden bg-secondary-light/30"
                >
                  <RegionSvg
                    viewBox={`0 0 ${TW_DUAL_W} ${TW_DUAL_H}`}
                    aspectRatio={`${TW_DUAL_W} / ${TW_DUAL_H}`}
                    paths={TW_DUAL_PATHS}
                    cities={TW_DUAL_CITIES}
                    containerW={TW_DUAL_W}
                    containerH={TW_DUAL_H}
                    hoveredSlug={hoveredSlug}
                    onCityHover={(city, pinColor, x, y, cw, ch, domContainer) =>
                      onCityHover(city, pinColor, x, y, cw, ch, 'asia-dual', domContainer)
                    }
                    onCityLeave={onCityLeave}
                    onCityClick={onCityClick}
                  />

                  {/* Tooltip scoped inside East Asia card */}
                  <AnimatePresence>
                    {tip && tip.cardId === 'asia-dual' && (
                      <CityTooltip
                        tip={tip}
                        onCityClick={onCityClick}
                        onMouseEnter={onTooltipEnter}
                        onMouseLeave={onTooltipLeave}
                      />
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE: EUROPE ONLY (Full width card) */}
        {viewMode === 'europe' && (
          <div className="p-3.5 sm:p-5 bg-cream/40">
            <div className="bg-white rounded-2xl border-2 border-primary/30 shadow-sm flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-gradient-to-r from-primary/10 via-primary/5 to-white border-b border-primary/20">
                <div className="flex items-center gap-2.5">
                  <img src={FLAG_EU} alt="" className="w-6 h-6 rounded-full object-cover shrink-0 shadow-xs" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-navy font-heading">
                      {t('ui.europeFull')}
                    </h4>
                    <p className="text-xs text-navy-light font-medium">
                      {['riga', 'rotterdam', 'barcelona'].map((slug) => `${t(`cities.${slug}.name`)} (${t(`cities.${slug}.neighbourhood`)})`).join(', ')}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary text-white shadow-2xs">
                  {t('about.europeTitle')}
                </span>
              </div>

              <div
                data-map-container="true"
                className="relative w-full overflow-hidden bg-secondary-light/30"
              >
                <RegionSvg
                  viewBox={`0 0 ${FULL_W} ${FULL_H}`}
                  aspectRatio={`${FULL_W} / ${FULL_H}`}
                  paths={EU_FULL_PATHS}
                  cities={EU_FULL_CITIES}
                  containerW={FULL_W}
                  containerH={FULL_H}
                  hoveredSlug={hoveredSlug}
                  onCityHover={(city, pinColor, x, y, cw, ch, domContainer) =>
                    onCityHover(city, pinColor, x, y, cw, ch, 'europe-full', domContainer)
                  }
                  onCityLeave={onCityLeave}
                  onCityClick={onCityClick}
                />

                <AnimatePresence>
                  {tip && tip.cardId === 'europe-full' && (
                    <CityTooltip
                      tip={tip}
                      onCityClick={onCityClick}
                      onMouseEnter={onTooltipEnter}
                      onMouseLeave={onTooltipLeave}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE: EAST ASIA ONLY (Full width card) */}
        {viewMode === 'taipei' && (
          <div className="p-3.5 sm:p-5 bg-cream/40">
            <div className="bg-white rounded-2xl border-2 border-[#d6453d]/30 shadow-sm flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-gradient-to-r from-[#d6453d]/10 via-[#d6453d]/5 to-white border-b border-[#d6453d]/20">
                <div className="flex items-center gap-2.5">
                  <img src={FLAG_TW} alt="" className="w-6 h-6 rounded-full object-cover shrink-0 shadow-xs" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-navy font-heading">
                      {t('ui.asiaFull')}
                    </h4>
                    <p className="text-xs text-navy-light font-medium">
                      {t('ui.ruianRegion')}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#d6453d] text-white shadow-2xs">
                  {t('ui.eastAsia')}
                </span>
              </div>

              <div
                data-map-container="true"
                className="relative w-full overflow-hidden bg-secondary-light/30"
              >
                <RegionSvg
                  viewBox={`0 0 ${FULL_W} ${FULL_H}`}
                  aspectRatio={`${FULL_W} / ${FULL_H}`}
                  paths={TW_FULL_PATHS}
                  cities={TW_FULL_CITIES}
                  containerW={FULL_W}
                  containerH={FULL_H}
                  hoveredSlug={hoveredSlug}
                  onCityHover={(city, pinColor, x, y, cw, ch, domContainer) =>
                    onCityHover(city, pinColor, x, y, cw, ch, 'asia-full', domContainer)
                  }
                  onCityLeave={onCityLeave}
                  onCityClick={onCityClick}
                />

                <AnimatePresence>
                  {tip && tip.cardId === 'asia-full' && (
                    <CityTooltip
                      tip={tip}
                      onCityClick={onCityClick}
                      onMouseEnter={onTooltipEnter}
                      onMouseLeave={onTooltipLeave}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ───────── Bottom Interactive Legend & Attribution Bar ───────── */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 py-3 border-t border-secondary/30 bg-cream/30">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="text-[10px] sm:text-[11px] font-bold text-navy/70 uppercase tracking-wider font-heading">
            {t('ui.locations')}
          </span>
          {cities.map((city) => {
            const pinColor = CITY_PIN_COLORS[city.slug] ?? city.color;
            const isHovered = hoveredSlug === city.slug;
            return (
              <button
                key={city.slug}
                type="button"
                onClick={() => navigate(`/cities/${city.slug}`)}
                onMouseEnter={() => setHoveredSlug(city.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                  isHovered
                    ? 'bg-white border-primary/50 text-primary shadow-xs scale-105'
                    : 'bg-white/80 border-secondary/40 text-navy hover:bg-white hover:border-secondary'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white shadow-2xs shrink-0"
                  style={{ backgroundColor: pinColor }}
                />
                <img
                  src={city.flag}
                  alt=""
                  className="w-3.5 h-3.5 rounded-full object-cover shrink-0 shadow-2xs"
                  aria-hidden="true"
                />
                <span>{t(`cities.${city.slug}.name`)}</span>
              </button>
            );
          })}
        </div>

        <p className="text-[10px] text-navy/40 font-medium tracking-wide">
          {t('ui.mapAttribution')}
        </p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   Subcomponent: Floating City Tooltip
   ════════════════════════════════════════════════════════════ */
function CityTooltip({
  tip,
  onCityClick,
  onMouseEnter,
  onMouseLeave,
}: {
  tip: TooltipState;
  onCityClick: (city: CityData) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const { t } = useTranslation();
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState<{
    w: number;
    h: number;
  }>({
    w: tip.parentW,
    h: tip.parentH,
  });

  useEffect(() => {
    setContainerSize({ w: tip.parentW, h: tip.parentH });
  }, [tip.parentW, tip.parentH]);

  useEffect(() => {
    const handleResize = () => {
      const parent = tooltipRef.current?.parentElement;
      if (parent) {
        setContainerSize({
          w: parent.clientWidth,
          h: parent.clientHeight,
        });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const CARD_WIDTH = 215;
  const CARD_HEIGHT = 155;
  const PIN_RADIUS = 9;
  const ARROW_HEIGHT = 7;
  const ARROW_GAP = 2;
  const TOTAL_OFFSET = PIN_RADIUS + ARROW_GAP + ARROW_HEIGHT; // 18px
  const MARGIN_X = 12;
  const MARGIN_Y = 10;

  // Exact coordinates of pin in container pixels
  const parentW = containerSize.w || tip.containerW;
  const parentH = containerSize.h || tip.containerH;
  const pinX = (tip.x / tip.containerW) * parentW;
  const pinY = (tip.y / tip.containerH) * parentH;

  // Determine whether to place card above or below the pin
  const spaceAbove = pinY - TOTAL_OFFSET - CARD_HEIGHT;
  const spaceBelow = parentH - (pinY + TOTAL_OFFSET + CARD_HEIGHT);
  const isBelow = spaceAbove < MARGIN_Y && spaceBelow >= spaceAbove;

  // Clamped top position so it never overflows map top/bottom
  const rawTop = isBelow
    ? pinY + TOTAL_OFFSET
    : pinY - TOTAL_OFFSET - CARD_HEIGHT;
  const cardTop = Math.max(
    MARGIN_Y,
    Math.min(rawTop, parentH - CARD_HEIGHT - MARGIN_Y),
  );

  // Clamped left position so it never overflows map left/right
  const idealLeft = pinX - CARD_WIDTH / 2;
  const minLeft = MARGIN_X;
  const maxLeft = Math.max(MARGIN_X, parentW - CARD_WIDTH - MARGIN_X);
  const cardLeft = Math.max(minLeft, Math.min(idealLeft, maxLeft));

  // Pointer position relative to card, clamped inside card's rounded corners
  const relativePinX = pinX - cardLeft;
  const clampedPointerX = Math.max(22, Math.min(relativePinX, CARD_WIDTH - 22));

  return (
    <motion.div
      ref={tooltipRef}
      key={tip.city.slug}
      initial={{ opacity: 0, y: isBelow ? -6 : 6, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: isBelow ? -4 : 4, scale: 0.95 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="absolute z-40 cursor-pointer pointer-events-auto"
      style={{
        left: `${cardLeft}px`,
        top: `${cardTop}px`,
        width: `${CARD_WIDTH}px`,
      }}
      onClick={() => onCityClick(tip.city)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="tooltip"
    >
      {/* Sharp pointer pointing UP at the city pin */}
      {isBelow && (
        <div
          className="absolute -top-[7px] pointer-events-none z-30"
          style={{
            left: `${clampedPointerX}px`,
            transform: 'translateX(-50%)',
          }}
        >
          <svg
            width="16"
            height="8"
            viewBox="0 0 16 8"
            className="block overflow-visible drop-shadow-[0_-2px_3px_rgba(31,58,82,0.12)]"
          >
            <path
              d="M 0 8 L 8 0 L 16 8"
              fill="#ffffff"
              stroke="#b8d5e8"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* Card body */}
      <div className="bg-white rounded-xl shadow-2xl border-2 border-secondary/40 overflow-hidden w-full hover:border-primary/60 transition-colors">
        {/* City banner */}
        <div
          className="h-[68px] w-full relative overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: tip.pinColor }}
        >
          <CityImage
            city={tip.city}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
            showFallbackIcon={false}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, ${tip.pinColor}99, transparent)`,
            }}
          />
          {/* Floating flag badge in top left corner */}
          <div className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-white/90 backdrop-blur-md shadow-xs border border-white/80 p-0.5 flex items-center justify-center z-10">
            <img
              src={tip.city.flag}
              alt=""
              className="w-full h-full rounded-full object-cover shadow-2xs shrink-0"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Card info */}
        <div className="px-3 py-2.5 bg-white">
          <h4 className="font-bold text-navy text-sm leading-tight font-heading">
            {t(`cities.${tip.city.slug}.name`)}
          </h4>
          <p className="text-[11px] text-navy-light mt-0.5 font-medium truncate">
            {t(`cities.${tip.city.slug}.neighbourhood`)}
          </p>
          <div className="mt-2 pt-1.5 border-t border-secondary/20 flex items-center justify-between text-primary">
            <span className="text-[10px] font-bold">
              {t('ui.explore')}
            </span>
            <span className="text-xs" aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </div>

      {/* Sharp pointer pointing DOWN at the city pin */}
      {!isBelow && (
        <div
          className="absolute -bottom-[7px] pointer-events-none z-30"
          style={{
            left: `${clampedPointerX}px`,
            transform: 'translateX(-50%)',
          }}
        >
          <svg
            width="16"
            height="8"
            viewBox="0 0 16 8"
            className="block overflow-visible drop-shadow-[0_2px_3px_rgba(31,58,82,0.12)]"
          >
            <path
              d="M 0 0 L 8 8 L 16 0"
              fill="#ffffff"
              stroke="#b8d5e8"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════
   Subcomponent: Region SVG Canvas
   Zero mouse wheel interception — smooth browser scrolling.
   ════════════════════════════════════════════════════════════ */
interface RegionSvgProps {
  viewBox: string;
  aspectRatio: string;
  paths: {
    countries: Array<{ id: string; d: string }>;
    borders: string;
    graticule: string;
  };
  cities: ProjectedCity[];
  containerW: number;
  containerH: number;
  hoveredSlug: string | null;
  onCityHover: (
    city: CityData,
    pinColor: string,
    x: number,
    y: number,
    containerW: number,
    containerH: number,
    domContainer?: HTMLDivElement | null,
  ) => void;
  onCityLeave: () => void;
  onCityClick: (city: CityData) => void;
}

function RegionSvg({
  viewBox,
  aspectRatio,
  paths,
  cities,
  containerW,
  containerH,
  hoveredSlug,
  onCityHover,
  onCityLeave,
  onCityClick,
}: RegionSvgProps) {
  const { t } = useTranslation();
  const gradientId = useMemo(
    () => `ocean-g-${Math.random().toString(36).slice(2, 8)}`,
    [],
  );
  const patternId = useMemo(
    () => `dots-${Math.random().toString(36).slice(2, 8)}`,
    [],
  );

  return (
    <svg
      viewBox={viewBox}
      className="w-full h-full block"
      style={{
        aspectRatio,
        touchAction: 'auto', // Allows native page scrolling on touch
      }}
      role="img"
    >
      <defs>
        {/* Ocean radial gradient */}
        <radialGradient id={gradientId} cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor={PALETTE.ocean} />
          <stop offset="100%" stopColor={PALETTE.oceanDeep} />
        </radialGradient>

        {/* Subtle dot texture */}
        <pattern
          id={patternId}
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="13"
            cy="13"
            r="0.65"
            fill={PALETTE.primary}
            opacity="0.06"
          />
        </pattern>

        {/* Marker drop shadow */}
        <filter id="reg-shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow
            dx="0"
            dy="1.5"
            stdDeviation="1.5"
            floodColor={PALETTE.navy}
            floodOpacity="0.25"
          />
        </filter>

        {/* Marker glow on hover */}
        <filter id="reg-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Layer 0: Ocean */}
      <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />

      {/* Layer 1: Graticule lines */}
      <path
        d={paths.graticule}
        fill="none"
        stroke={PALETTE.graticule}
        strokeWidth={0.5}
        opacity={0.35}
      />

      {/* Layer 2: Real landmasses / countries */}
      {paths.countries.map(({ id, d }) => (
        <path
          key={id}
          d={d}
          fill={PALETTE.land}
          stroke={PALETTE.landEdge}
          strokeWidth={0.65}
          strokeLinejoin="round"
        />
      ))}

      {/* Layer 3: Sovereign internal borders */}
      <path
        d={paths.borders}
        fill="none"
        stroke={PALETTE.border}
        strokeWidth={0.5}
        strokeLinejoin="round"
        opacity={0.6}
      />

      {/* Layer 4: City markers */}
      {cities.map(({ city, pinColor, x, y }) => {
        const hovered = hoveredSlug === city.slug;
        const r = hovered ? 9 : 7;
        const dotR = hovered ? 3.5 : 2.5;
        const pulseR = 14;
        const labelY = y + (hovered ? 17 : 15);

        return (
          <g
            key={city.slug}
            className="cursor-pointer"
            onClick={() => onCityClick(city)}
            onMouseEnter={(e) => {
              const domContainer = (e.currentTarget as SVGElement).closest<HTMLDivElement>(
                '[data-map-container="true"]',
              );
              onCityHover(city, pinColor, x, y, containerW, containerH, domContainer);
            }}
            onMouseLeave={onCityLeave}
            onFocus={(e) => {
              const domContainer = (e.currentTarget as SVGElement).closest<HTMLDivElement>(
                '[data-map-container="true"]',
              );
              onCityHover(city, pinColor, x, y, containerW, containerH, domContainer);
            }}
            onBlur={onCityLeave}
            role="button"
            tabIndex={0}
            aria-label={t('ui.exploreLabel', { city: t(`cities.${city.slug}.name`), country: t(`cities.${city.slug}.country`) })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onCityClick(city);
              }
            }}
          >
            {/* Animated radar pulse wave */}
            <circle cx={x} cy={y} r={pulseR} fill={pinColor} opacity={0.22}>
              <animate
                attributeName="r"
                values={`${pulseR};${pulseR * 2.2};${pulseR}`}
                dur="2.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.22;0.02;0.22"
                dur="2.5s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Main marker circle */}
            <circle
              cx={x}
              cy={y}
              r={r}
              fill={pinColor}
              stroke={PALETTE.white}
              strokeWidth={2.4}
              filter={hovered ? 'url(#reg-glow)' : 'url(#reg-shadow)'}
            />

            {/* Inner crisp dot */}
            <circle cx={x} cy={y} r={dotR} fill={PALETTE.white} />

            {/* City label with protective stroke halo */}
            <text
              x={x}
              y={labelY}
              textAnchor="middle"
              fill={PALETTE.navy}
              fontSize={11.5}
              fontWeight={800}
              fontFamily="'Inter', system-ui, sans-serif"
              style={{
                paintOrder: 'stroke fill',
                stroke: PALETTE.white,
                strokeWidth: '4px',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
              }}
            >
              {t(`cities.${city.slug}.name`)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
