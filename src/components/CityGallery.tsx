import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { CityData } from '../content/cities';
import { resolveAssetUrl } from '../utils/assets';
import CityImage from './CityImage';
import ArrowIcon from './ArrowIcon';

interface GalleryPhoto { src: string; large: string; slot: number }

export default function CityGallery({ city }: { city: CityData }) {
  const { t } = useTranslation();
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [position, setPosition] = useState({ previous: false, next: false });
  const track = useRef<HTMLDivElement>(null);
  const metrics = useRef({ step: 1, maximum: 0 });

  useEffect(() => {
    const controller = new AbortController();
    fetch(resolveAssetUrl('images/cities/_gallery/manifest.json'), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Gallery manifest unavailable');
        return response.json() as Promise<Record<string, GalleryPhoto[]>>;
      })
      .then((manifest) => {
        if (!controller.signal.aborted) setPhotos(manifest[city.slug] ?? []);
      })
      .catch(() => { /* Retain the overview if the gallery is unavailable. */ });
    return () => { controller.abort(); };
  }, [city.slug]);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      const left = element.scrollLeft;
      const next = {
        previous: left > 2,
        next: left < metrics.current.maximum - 2,
      };
      setPosition((current) => current.previous === next.previous && current.next === next.next ? current : next);
    };
    // Layout measurements only change when the track is resized or photos change.
    const measure = () => {
      const first = element.firstElementChild as HTMLElement | null;
      metrics.current = {
        step: first ? first.getBoundingClientRect().width + (parseFloat(getComputedStyle(element).gap) || 0) : 1,
        maximum: Math.max(0, element.scrollWidth - element.clientWidth),
      };
      update();
    };
    const onScroll = () => {
      // Keep React renders off the scrolling path; refresh controls after it settles.
      clearTimeout(settleTimer);
      settleTimer = setTimeout(update, 150);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.addEventListener('scroll', onScroll, { passive: true });
    element.addEventListener('scrollend', update);
    measure();
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', onScroll);
      element.removeEventListener('scrollend', update);
      clearTimeout(settleTimer);
    };
  }, [photos]);

  const move = (direction: number) => {
    const element = track.current;
    if (element) element.scrollBy({
      left: direction * metrics.current.step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <section id="gallery" tabIndex={-1} className="city-gallery city-content-section" aria-labelledby="city-gallery-heading" aria-roledescription={t('ui.carousel')}>
      <div className="city-gallery-header">
        <h2 id="city-gallery-heading">{t('cities.gallery')}</h2>
        <div className="city-gallery-controls">
          <button type="button" aria-label={t('cities.previousPhoto')} aria-controls="city-gallery-track" disabled={!position.previous} onClick={() => move(-1)}><ArrowIcon direction="left" /></button>
          <button type="button" aria-label={t('cities.nextPhoto')} aria-controls="city-gallery-track" disabled={!position.next} onClick={() => move(1)}><ArrowIcon /></button>
        </div>
      </div>
      <div id="city-gallery-track" ref={track} className="city-gallery-track" tabIndex={0} aria-label={t('cities.gallery')} onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        {photos.length ? photos.map((photo, index) => (
          <div className="city-gallery-slide" key={photo.src} role="group" aria-roledescription={t('ui.slide')} aria-label={`${index + 1} / ${photos.length}`}>
            <img
              src={resolveAssetUrl(photo.src)}
              srcSet={`${resolveAssetUrl(photo.src)} 640w, ${resolveAssetUrl(photo.large)} 1280w`}
              sizes="(max-width: 767px) 86vw, (max-width: 1208px) calc((100vw - 80px) / 3), 376px"
              width="640" height="480"
              alt={city.galleryAlt?.[photo.slot] ?? `${t(`cities.${city.slug}.name`)} - ${t(`cities.${city.slug}.neighbourhood`)}, ${t('cities.photo')} ${photo.slot}`}
              className="city-photo-image" loading="lazy" decoding="async"
            />
          </div>
        )) : (
          <div className="city-gallery-slide" role="group" aria-roledescription={t('ui.slide')} aria-label="1 / 1">
            <CityImage city={city} imgClassName="city-photo-image" />
          </div>
        )}
      </div>
    </section>
  );
}
