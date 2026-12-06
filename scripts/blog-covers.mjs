import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const sha256 = data => createHash('sha256').update(data).digest('hex');

export async function buildBlogCovers(posts, write, cacheDirectory) {
  await fs.mkdir(cacheDirectory, { recursive: true });
  await Promise.all(posts.map(async ({ slug, coverSource, coverSha256 }) => {
    const cover = new URL(coverSource);
    if (
      !/^[a-z0-9-]+$/.test(slug) || !/^[a-f0-9]{64}$/.test(coverSha256) ||
      cover.protocol !== 'https:' || !['blog.chaojisizhu.com', 'img.chaojisizhu.com'].includes(cover.hostname) ||
      cover.username || cover.password || cover.port
    ) throw new Error('Invalid cover source: ' + slug);
    const file = new URL(coverSha256, cacheDirectory);
    let bytes = await fs.readFile(file).catch(e => {
      if (e.code === 'ENOENT') return null;
      throw e;
    });
    if (!bytes || sha256(bytes) !== coverSha256) {
      const response = await fetch(cover, { redirect: 'error', signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`Cover ${slug} failed: HTTP ${response.status}`);
      bytes = Buffer.from(await response.arrayBuffer());
      if (sha256(bytes) !== coverSha256) throw new Error('Cover changed: ' + slug + '. Update the manifest after verifying it.');
      await fs.writeFile(file, bytes);
    }
    await write('assets/blog/' + slug + '.jpg', await sharp(bytes).autoOrient()
      .resize(1600, 900, { fit: 'cover', position: 'attention' }).jpeg({ quality: 86 }).toBuffer());
  }));
}
