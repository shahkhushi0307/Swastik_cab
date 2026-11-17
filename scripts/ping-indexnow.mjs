/**
 * Script to automatically ping IndexNow API (Bing, Yandex, Naver, Seznam)
 * submitting all canonical and programmatic landing pages.
 */
async function pingIndexNow() {
  const host = 'swastik-cab.vercel.app';
  const key = 'b77fca0ac8889d25';
  
  const routes = [
    'surat-to-mumbai-airport-cab',
    'mumbai-airport-to-surat-cab',
    'surat-to-ahmedabad-cab',
    'surat-to-statue-of-unity-cab',
    'surat-to-saputara-cab',
    'surat-to-vadodara-cab',
    'surat-to-navi-mumbai-airport-cab',
    'navi-mumbai-airport-to-surat-cab',
    'surat-to-gift-city-gandhinagar-cab',
    'surat-to-dholera-sir-cab',
    'surat-to-dahej-gandhar-cab',
    'surat-to-morbi-rajkot-cab',
    'surat-to-gir-national-park-diu-cab',
    'surat-to-dwarka-somnath-tour-cab',
    'surat-to-lonavala-mahabaleshwar-cab',
    'surat-to-goa-outstation-cab'
  ];

  const compares = [
    'swastik-cab-vs-ola-outstation-surat',
    'swastik-cab-vs-uber-intercity-surat',
    'swastik-cab-vs-app-cabs-mumbai-airport',
    'kia-carens-vs-innova-crysta-cab-surat',
    'one-way-drop-vs-round-trip-outstation-cab'
  ];

  const urlList = [
    `https://${host}/`,
    `https://${host}/privacy-policy`,
    `https://${host}/terms-and-conditions`,
    ...routes.map(r => `https://${host}/routes/${r}`),
    ...compares.map(c => `https://${host}/compare/${c}`)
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
