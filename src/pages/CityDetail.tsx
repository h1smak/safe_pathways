import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { CSSProperties } from 'react';
import { resolveAssetUrl } from '../utils/assets';
import SEO from '../components/SEO';
import CityHeroCollage from '../components/CityHeroCollage';
import NeighbourhoodMap from '../components/NeighbourhoodMap';
import CityGallery from '../components/CityGallery';
import ArrowIcon from '../components/ArrowIcon';
import { cities } from '../content/cities';

export default function CityDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const city = cities.find((c) => c.slug === slug);

  if (!city) {
    return (
      <section className="city-not-found city-container">
        <h1>{t('ui.cityNotFound')}</h1>
        <Link to="/cities" className="city-back"><ArrowIcon direction="left" />{t('cities.backToAll')}</Link>
      </section>
    );
  }

  const prefix = `cities.${city.slug}`;
  const showGallery = city.slug !== 'barcelona';
  const researcherCount = city.slug === 'barcelona' ? 4 : 2;
  const team: NonNullable<typeof city.team> = city.team ?? [
    ...Array.from({ length: researcherCount }, (_, index) => t('ui.researcher', { number: index + 1 })),
    ...(city.slug === 'riga' ? [t('ui.coordinator')] : []),
  ].map((name) => ({ name, role: t('cities.teamDetailsSoon') }));
  const sections = [
    { id: 'context', label: t('cities.localContext') },
    { id: 'research', label: t('cities.research') },
    { id: 'team', label: t('cities.localTeam') },
    ...(showGallery ? [{ id: 'gallery', label: t('cities.gallery') }] : []),
  ];

  return (
    <article className="city-detail" data-city={city.slug} style={{ '--city-color': city.color } as CSSProperties}>
      <SEO title={`${t(`${prefix}.name`)} - ${t(`${prefix}.neighbourhood`)}`} description={t(`${prefix}.description`)} />

      <section className="city-hero">
        <div className="city-container">
          <Link to="/cities" className="city-back"><ArrowIcon direction="left" />{t('cities.backToAll')}</Link>
          <div className="city-hero-layout">
            <div className="city-hero-copy">
              <div className="city-location">
                <span>{t(`${prefix}.country`)}</span>
              </div>
              <h1>{t(`${prefix}.name`)}</h1>
              <p className="city-neighbourhood">{t(`${prefix}.neighbourhood`)}</p>
              <p className="city-intro">{t(`${prefix}.description`)}</p>
            </div>
            <CityHeroCollage key={city.slug} city={city} />
          </div>
        </div>
      </section>

      <nav className="city-section-nav" aria-label={t('cities.onThisPage')}>
        <div className="city-container city-section-links">
          {sections.map(({ id, label }) => (
            <button key={id} type="button" onClick={() => {
              const section = document.getElementById(id);
              section?.scrollIntoView({ block: 'start' });
              section?.focus({ preventScroll: true });
            }}>{label}</button>
          ))}
        </div>
      </nav>

      <div className="city-container city-content">
        <section id="context" tabIndex={-1} className="city-context city-content-section">
          <h2>{t('cities.localContext')}</h2>
          <div className="space-y-4">
            {t(`${prefix}.context`).split('\n\n').map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <NeighbourhoodMap key={city.slug} city={city} />
        </section>

        <section id="research" tabIndex={-1} className="city-research city-content-section" aria-label={t('cities.research')}>
          <h2 className="city-research-title">{t('cities.research')}</h2>
          <div>
            <h3>{t('cities.findings')}</h3>
            <p>{t(`${prefix}.findingsText`)}</p>
          </div>
          <div>
            <h3>{t('cities.outputs')}</h3>
            <p>{t(`${prefix}.outputsText`)}</p>
          </div>
        </section>

        <section id="team" tabIndex={-1} className="city-team city-content-section">
          <h2>{t('cities.localTeam')}</h2>
          <div className="city-team-list">
            {team.map(({ name, role, portrait }) => (
              <div key={name} className="city-team-member">
                {portrait ? (
                  <img className="size-20 rounded-full object-cover shrink-0" src={resolveAssetUrl(portrait)} alt="" loading="lazy" width="80" height="80" />
                ) : (
                  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="16" cy="11" r="5" />
                    <path d="M6 28v-3a10 10 0 0 1 20 0v3" />
                  </svg>
                )}
                <div><h3>{name}</h3><p>{role}</p></div>
              </div>
            ))}
          </div>
        </section>

        {showGallery && <CityGallery key={city.slug} city={city} />}
      </div>
    </article>
  );
}
