import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { resolveAssetUrl } from '../utils/assets';
import type { NewsAttachment } from '../content/news';

export function ArticleImage({ src, alt, caption, eager = false }: {
  src: string; alt: string; caption?: string; eager?: boolean;
}) {
  const { t } = useTranslation();
  const [failed, setFailed] = useState(false);
  return (
    <figure className="news-figure">
      {failed ? <p className="news-media-unavailable">{t('news.imageUnavailable')}: {alt}</p> : (
        <a href={resolveAssetUrl(src)} target="_blank" rel="noopener noreferrer" aria-label={t('news.openImage', { description: alt })}>
          <img src={resolveAssetUrl(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
        </a>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function ArticleFile({ file }: { file: NewsAttachment }) {
  const { t } = useTranslation();
  const external = /^https?:\/\//i.test(file.src);
  return (
    <a className="news-file" href={resolveAssetUrl(file.src)} download={external ? undefined : true} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M12 11v7m-3-3 3 3 3-3" />
      </svg>
      <span className="news-file-copy">
        <strong>{file.title}</strong>
        {file.description && <span>{file.description}</span>}
        <span className="news-file-meta">{[file.format, file.size, external ? t('news.openFile') : t('news.downloadFile')].filter(Boolean).join(' · ')}</span>
      </span>
    </a>
  );
}
