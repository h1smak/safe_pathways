import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { localeTags } from '../i18n';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  type?: string;
}

export default function SEO({ title, description, image, type = 'website' }: SEOProps) {
  const { i18n } = useTranslation();
  const location = useLocation();
  const siteUrl = 'https://safepathways.eu'; // TODO: Replace with actual URL
  const fullTitle = `${title} | SafePathways`;
  const url = `${siteUrl}${location.pathname}`;
  const ogImage = image || `${siteUrl}/og-image.jpg`; // TODO: Create OG image

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="SafePathways" />
      <meta property="og:locale" content={(localeTags[i18n.resolvedLanguage || 'en'] || 'en-GB').replace('-', '_')} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
