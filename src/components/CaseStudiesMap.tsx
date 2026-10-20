import { useState, useCallback, useMemo } from 'react';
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
      .map((f) => ({ id: String(f.id ?? ''), d: pathGen(f) ?? '' }))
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
  leftPercent: number;
  topPercent: number;
  cardId: string;
}

/* ════════════════════════════════════════════════════════════
   Main Component
   ════════════════════════════════════════════════════════════ */
export default function CaseStudiesMap() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [tip, setTip] = useState<TooltipState | null>(null);

  const onCityHover = useCallback(
    (
      city: CityData,
      pinColor: string,
      x: number,
      y: number,
      containerW: number,
      containerH: number,
      cardId: string,
    ) => {
      setHoveredSlug(city.slug);
      setTip({
        city,
        pinColor,
        leftPercent: (x / containerW) * 100,
        topPercent: (y / containerH) * 100,
        cardId,
      });
    },
    [],
  );

  const onCityLeave = useCallback(() => {
    setHoveredSlug(null);
    setTip(null);
  }, []);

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
            Focused Study Hubs
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-navy font-heading">
            {viewMode === 'all'
              ? 'Europe & East Asia (4 Locations)'
              : viewMode === 'europe'
                ? 'Europe Hub (Riga, Rotterdam, Barcelona)'
                : 'East Asia Hub (Taipei, Taiwan)'}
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
              <span>All Hubs</span>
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
              <span>Europe (3)</span>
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
              <span>East Asia (1)</span>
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
                        <span>Europe Hub</span>
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-navy-light font-medium">
                        Riga (LV) · Rotterdam (NL) · Barcelona (ES)
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-primary text-white shadow-2xs shrink-0">
                    3 Locations
                  </span>
                </div>

                {/* Map SVG container */}
                <div className="relative w-full overflow-hidden bg-secondary-light/30">
                  <RegionSvg
                    viewBox={`0 0 ${EU_DUAL_W} ${EU_DUAL_H}`}
                    aspectRatio={`${EU_DUAL_W} / ${EU_DUAL_H}`}
                    paths={EU_DUAL_PATHS}
                    cities={EU_DUAL_CITIES}
                    containerW={EU_DUAL_W}
                    containerH={EU_DUAL_H}
                    hoveredSlug={hoveredSlug}
                    onCityHover={(city, pinColor, x, y, cw, ch) =>
                      onCityHover(city, pinColor, x, y, cw, ch, 'europe-dual')
                    }
                    onCityLeave={onCityLeave}
                    onCityClick={onCityClick}
                  />

                  {/* Tooltip scoped inside Europe card */}
                  <AnimatePresence>
                    {tip && tip.cardId === 'europe-dual' && (
                      <CityTooltip tip={tip} onCityClick={onCityClick} />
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
                        <span>East Asia Hub</span>
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-navy-light font-medium">
                        Taipei (Taiwan) & Surrounding Region
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#d6453d] text-white shadow-2xs shrink-0">
                    1 Location
                  </span>
                </div>

                {/* Map SVG container */}
                <div className="relative w-full overflow-hidden bg-secondary-light/30">
                  <RegionSvg
                    viewBox={`0 0 ${TW_DUAL_W} ${TW_DUAL_H}`}
                    aspectRatio={`${TW_DUAL_W} / ${TW_DUAL_H}`}
                    paths={TW_DUAL_PATHS}
                    cities={TW_DUAL_CITIES}
                    containerW={TW_DUAL_W}
                    containerH={TW_DUAL_H}
                    hoveredSlug={hoveredSlug}
                    onCityHover={(city, pinColor, x, y, cw, ch) =>
                      onCityHover(city, pinColor, x, y, cw, ch, 'asia-dual')
                    }
                    onCityLeave={onCityLeave}
                    onCityClick={onCityClick}
                  />

                  {/* Tooltip scoped inside East Asia card */}
                  <AnimatePresence>
                    {tip && tip.cardId === 'asia-dual' && (
                      <CityTooltip tip={tip} onCityClick={onCityClick} />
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
                      Europe Hub — All 3 Neighbourhood Locations
                    </h4>
                    <p className="text-xs text-navy-light font-medium">
                      Riga (Centra apkaime), Rotterdam (Lombardijen), Barcelona (Dreta de l'Eixample)
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary text-white shadow-2xs">
                  Europe Region
                </span>
              </div>

              <div className="relative w-full overflow-hidden bg-secondary-light/30">
                <RegionSvg
                  viewBox={`0 0 ${FULL_W} ${FULL_H}`}
                  aspectRatio={`${FULL_W} / ${FULL_H}`}
                  paths={EU_FULL_PATHS}
                  cities={EU_FULL_CITIES}
                  containerW={FULL_W}
                  containerH={FULL_H}
                  hoveredSlug={hoveredSlug}
                  onCityHover={(city, pinColor, x, y, cw, ch) =>
                    onCityHover(city, pinColor, x, y, cw, ch, 'europe-full')
                  }
                  onCityLeave={onCityLeave}
                  onCityClick={onCityClick}
                />

                <AnimatePresence>
                  {tip && tip.cardId === 'europe-full' && (
                    <CityTooltip tip={tip} onCityClick={onCityClick} />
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
                      East Asia Hub — Taipei, Taiwan
                    </h4>
                    <p className="text-xs text-navy-light font-medium">
                      Ruian Subdistrict, Daan District, Taipei (Taiwan) & East Asian Region
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#d6453d] text-white shadow-2xs">
                  East Asia Region
                </span>
              </div>

              <div className="relative w-full overflow-hidden bg-secondary-light/30">
                <RegionSvg
                  viewBox={`0 0 ${FULL_W} ${FULL_H}`}
                  aspectRatio={`${FULL_W} / ${FULL_H}`}
                  paths={TW_FULL_PATHS}
                  cities={TW_FULL_CITIES}
                  containerW={FULL_W}
                  containerH={FULL_H}
                  hoveredSlug={hoveredSlug}
                  onCityHover={(city, pinColor, x, y, cw, ch) =>
                    onCityHover(city, pinColor, x, y, cw, ch, 'asia-full')
                  }
                  onCityLeave={onCityLeave}
                  onCityClick={onCityClick}
                />

                <AnimatePresence>
                  {tip && tip.cardId === 'asia-full' && (
                    <CityTooltip tip={tip} onCityClick={onCityClick} />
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
            Locations:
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
                  className="w-2.5 h-2.5 rounded-full border border-white shadow-2xs"
                  style={{ backgroundColor: pinColor }}
                />
                <span>{city.name}</span>
                <span className="text-[10px] text-navy/50 font-normal inline-flex items-center gap-1">
                  <img src={city.flag} alt="" className="w-2.5 h-2.5 rounded-full object-cover shrink-0" aria-hidden="true" />
                  ({city.country})
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[10px] text-navy/40 font-medium tracking-wide">
          Natural Earth · Geographically Accurate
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
}: {
  tip: TooltipState;
  onCityClick: (city: CityData) => void;
}) {
  return (
    <motion.div
      key={tip.city.slug}
      initial={{ opacity: 0, y: 6, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.94 }}
      transition={{ duration: 0.15 }}
      className="absolute z-40 cursor-pointer pointer-events-auto"
      style={{
        left: `${tip.leftPercent}%`,
        top: `${tip.topPercent}%`,
        transform: 'translate(-50%, calc(-100% - 15px))',
      }}
      onClick={() => onCityClick(tip.city)}
      role="tooltip"
    >
      <div className="bg-white rounded-xl shadow-2xl border-2 border-secondary/40 overflow-hidden w-[215px] hover:border-primary/60 transition-colors">
        {/* City banner */}
        <div
          className="h-[68px] w-full relative overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: tip.pinColor }}
        >
          <CityImage
            city={tip.city}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, ${tip.pinColor}99, transparent)`,
            }}
          />
          <span
            className="absolute bottom-1.5 left-2.5 text-lg drop-shadow-sm"
            aria-hidden="true"
          >
            {tip.city.icon}
          </span>
          <span className="absolute top-1.5 right-2 px-1.5 py-0.5 rounded-full bg-navy/70 backdrop-blur-xs text-white text-[9px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
            <img src={tip.city.flag} alt="" className="w-2.5 h-2.5 rounded-full object-cover shrink-0" aria-hidden="true" />
            <span>{tip.city.country}</span>
          </span>
        </div>

        {/* Card info */}
        <div className="px-3 py-2.5">
          <h4 className="font-bold text-navy text-sm leading-tight font-heading">
            {tip.city.name}
          </h4>
          <p className="text-[11px] text-navy-light mt-0.5 font-medium">
            {tip.city.neighbourhood}
          </p>
          <div className="mt-2 pt-1.5 border-t border-secondary/20 flex items-center justify-between text-primary">
            <span className="text-[10px] font-bold">
              Explore case study
            </span>
            <span className="text-xs" aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </div>

      {/* Tooltip pointing arrow */}
      <div className="flex justify-center">
        <div
          className="w-2.5 h-2.5 rotate-45 bg-white border-r-2 border-b-2 border-secondary/40"
          style={{ marginTop: '-6px' }}
        />
      </div>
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
            onMouseEnter={() =>
              onCityHover(city, pinColor, x, y, containerW, containerH)
            }
            onMouseLeave={onCityLeave}
            onFocus={() =>
              onCityHover(city, pinColor, x, y, containerW, containerH)
            }
            onBlur={onCityLeave}
            role="button"
            tabIndex={0}
            aria-label={`View ${city.name}, ${city.country} case study`}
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
              {city.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
