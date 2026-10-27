import { createHash } from 'node:crypto';
import { access, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public/images/cities');
const generated = path.join(root, '_gallery');
const formats = ['png', 'jpg', 'svg', 'webp'];
const manifest = {};
await mkdir(generated, { recursive: true });
const exists = (file) => access(file).then(() => true, () => false);

for (const city of await readdir(root, { withFileTypes: true })) {
  if (!city.isDirectory() || city.name.startsWith('_')) continue;
  const photos = [];
  for (let slot = 1; slot <= 10; slot += 1) {
    for (const format of formats) {
      const source = path.join(root, city.name, 'gallery', `${slot}.${format}`);
      if (!await exists(source)) continue;
      try {
        const input = await readFile(source);
        const hash = createHash('sha256').update(input).update('gallery-v1').digest('hex').slice(0, 12);
        const variants = [];
        for (const width of [640, 1280]) {
          const filename = `${city.name}-${slot}-${hash}-${width}.webp`;
          const output = path.join(generated, filename);
          if (!await exists(output)) {
            await sharp(input).rotate().resize(width, width * 3 / 4, { fit: 'cover' }).webp({ quality: 82 }).toFile(output);
          }
          variants.push(`images/cities/_gallery/${filename}`);
        }
        photos.push({ src: variants[0], large: variants[1], slot });
        break;
      } catch (error) {
        console.warn(`Skipping unreadable gallery image ${source}: ${error.message}`);
      }
    }
  }
  manifest[city.name] = photos;
}
await writeFile(path.join(generated, 'manifest.json'), JSON.stringify(manifest));
console.log(`Prepared ${Object.values(manifest).reduce((total, photos) => total + photos.length, 0)} gallery images (640px / 1280px).`);
