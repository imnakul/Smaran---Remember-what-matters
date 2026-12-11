import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { BRAND } from '@/lib/content';

/*
 * The share card for X, Peerlist, WhatsApp and the rest: the app's painted
 * scene with the logo, name and tagline over a soft dark scrim. Generated at
 * build time, so it always carries the current tagline. Next.js also emits it
 * as the twitter:image, so X shows the same card.
 */

export const alt = `${BRAND.name}: ${BRAND.tagline} A free, private Android app with optional Notion sync.`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage(): Promise<ImageResponse> {
  const [scene, logo] = await Promise.all([
    readFile(join(process.cwd(), 'public/scene.jpg'), 'base64'),
    readFile(join(process.cwd(), 'public/logo.png'), 'base64'),
  ]);

  return new ImageResponse(
    (
      <div style={{ position: 'relative', display: 'flex', width: '100%', height: '100%' }}>
        <img
          src={`data:image/jpeg;base64,${scene}`}
          alt=""
          width={1200}
          height={675}
          style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 675, objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '64px 72px',
            backgroundImage: 'linear-gradient(180deg, rgba(7,11,9,0) 30%, rgba(7,11,9,0.9) 100%)',
            color: '#F4EFE6',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <img src={`data:image/png;base64,${logo}`} alt="" width={74} height={80} />
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -1 }}>{BRAND.name}</div>
          </div>
          <div style={{ marginTop: 18, fontSize: 40, lineHeight: 1.25, maxWidth: 900 }}>{BRAND.tagline}</div>
          <div style={{ marginTop: 22, fontSize: 26, opacity: 0.8 }}>
            Free for Android · Private and offline · Optional Notion sync
          </div>
        </div>
      </div>
    ),
    size,
  );
}
