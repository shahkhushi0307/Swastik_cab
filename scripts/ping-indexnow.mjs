/**
 * Script to automatically ping IndexNow API (Bing, Yandex, Naver, Seznam)
 * submitting all canonical and programmatic landing pages.
 */
import { 
  PROGRAMMATIC_ROUTES, 
  PROGRAMMATIC_COMPARE_PAGES, 
  PROGRAMMATIC_AREAS 
} from '../src/data/programmaticSeoPages.ts';

async function pingIndexNow() {
  const host = 'swastik-cab.vercel.app';
  const key = 'b77fca0ac8889d25';

  const urlList = [
    `https://${host}/`,
    `https://${host}/privacy-policy`,
    `https://${host}/terms-and-conditions`,
    ...PROGRAMMATIC_ROUTES.map(r => `https://${host}/routes/${r.slug}`),
    ...PROGRAMMATIC_COMPARE_PAGES.map(c => `https://${host}/compare/${c.slug}`),
    ...PROGRAMMATIC_AREAS.map(a => `https://${host}/areas/${a.slug}`),
  ];

  const payload = {
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList,
  };

  console.log(`[IndexNow] Pinging search engines with ${urlList.length} URLs...`);
  
  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    console.log(`[IndexNow] Response status: ${response.status}`);
    if (response.ok || response.status === 200 || response.status === 202) {
      console.log('[IndexNow] Successfully submitted URLs to IndexNow network!');
    } else {
      console.log(`[IndexNow] Notice: IndexNow returned status ${response.status}`);
    }
  } catch (err) {
    console.error('[IndexNow] Error pinging IndexNow:', err.message);
  }
}

pingIndexNow();
