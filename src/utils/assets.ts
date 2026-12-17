declare const __LOGO_VERSIONS__: Record<string, string>;

export const CITY_PHOTO_EXTENSIONS = ['png', 'jpg', 'svg', 'webp'] as const;

export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL || '/';
  const prefix = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const version = __LOGO_VERSIONS__[cleanPath];
  return `${prefix}${cleanPath}${version ? `?v=${version}` : ''}`;
}
