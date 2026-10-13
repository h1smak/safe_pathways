import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import SEO from '../components/SEO';
import Section from '../components/Section';
import SectionHeader from '../components/SectionHeader';
import CityCard from '../components/CityCard';
import CityImage from '../components/CityImage';
import { cities } from '../content/cities';

// Fix Leaflet default icon issue
const defaultIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function CaseStudies() {
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title="Case Studies"
        description="Explore four neighbourhoods across Europe and Asia where SafePathways studies children's active mobility: Riga, Rotterdam, Barcelona, and Taipei."
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <svg className="absolute left-0 bottom-0 w-96 h-96" viewBox="0 0 400 400">
            <circle cx="50" cy="350" r="200" fill="white" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-white"
          >
            {t('cities.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-white/80 max-w-2xl"
          >
            {t('cities.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Map */}
      <Section bg="white">
        <SectionHeader title={t('cities.mapPrompt')} />
        <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-secondary" style={{ height: '450px' }}>
          <MapContainer
            center={[40, 40]}
            zoom={3}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {cities.map((city) => (
              <Marker
                key={city.slug}
                position={[city.lat, city.lng]}
                icon={defaultIcon}
              >
                <Popup>
                  <div className="text-center p-1 min-w-[150px]">
                    <div className="w-full h-20 rounded-lg overflow-hidden mb-2 shadow-xs border border-secondary/30">
                      <CityImage
                        city={city}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover"
                      />
                    </div>
                    <strong className="text-navy font-heading text-sm sm:text-base">{city.name}</strong>
                    <br />
                    <span className="text-xs text-navy-light">{city.neighbourhood}</span>
                    <br />
                    <a
                      href={`#/cities/${city.slug}`}
                      className="text-primary text-xs font-bold mt-2 inline-flex items-center gap-1 hover:underline"
                    >
                      <span>Explore case study</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </Section>

      {/* City cards */}
      <Section bg="cream">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cities.map((city, i) => (
            <CityCard key={city.slug} city={city} delay={i * 0.1} />
          ))}
        </div>
      </Section>
    </>
  );
}
