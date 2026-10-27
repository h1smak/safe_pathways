import { useTranslation } from 'react-i18next';
import HeroBanner from './HeroBanner';
import { resolveAssetUrl } from '../utils/assets';

export default function NewsHero({ article = false }: { article?: boolean }) {
  const { t } = useTranslation();
  return (
    <HeroBanner
      title={t('news.title')}
      titleAs={article ? 'p' : 'h1'}
      subtitle={t('news.subtitle')}
      bannerSrc={resolveAssetUrl('banners/news.png')}
    />
  );
}
