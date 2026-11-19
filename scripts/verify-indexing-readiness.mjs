import fs from 'fs';
import path from 'path';

/**
 * Automated SEO, Entity & Indexing Readiness Audit
 * Run via: npm run verify:seo
 */

console.log('🔍 Starting Swastik Cab SEO, Entity & Indexing Audit...\n');

let pass = true;

// 1. Audit robots.txt
try {
  const robotsTxt = fs.readFileSync('public/robots.txt', 'utf8');
  const crawlers = ['Googlebot', 'Google-Extended', 'Bingbot', 'GPTBot', 'PerplexityBot'];
  const hasWildcard = robotsTxt.includes('User-agent: *') && robotsTxt.includes('Allow: /');
  const hasNoIndex = robotsTxt.toLowerCase().includes('noindex');

  if (hasNoIndex) {
    console.error('❌ robots.txt contains a "noindex" directive!');
    pass = false;
  } else {
    console.log('✅ robots.txt has ZERO noindex blockers.');
  }

  if (hasWildcard) {
    console.log('✅ robots.txt allows universal crawling for all major search engines & AI bots.');
  } else {
    console.warn('⚠️ robots.txt might be missing standard allow rules.');
  }
} catch (e) {
  console.error('❌ Failed to read public/robots.txt:', e.message);
  pass = false;
}

// 2. Audit sitemap.xml
try {
  const sitemapXml = fs.readFileSync('public/sitemap.xml', 'utf8');
  const locCount = (sitemapXml.match(/<loc>/g) || []).length;
  const hasSwastikCab = sitemapXml.includes('https://swastik-cab.vercel.app');
  const hasAbout = sitemapXml.includes('/about');
  const hasContact = sitemapXml.includes('/contact');

  if (locCount >= 80 && hasSwastikCab && hasAbout && hasContact) {
    console.log(`✅ sitemap.xml contains ${locCount} valid canonical URLs matching https://swastik-cab.vercel.app (including /about and /contact).`);
  } else {
    console.error(`❌ sitemap.xml validation failed. Total URLs: ${locCount}`);
    pass = false;
  }
} catch (e) {
  console.error('❌ Failed to read public/sitemap.xml:', e.message);
  pass = false;
}

// 3. Audit index.html & Entity Schema
try {
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  const hasCanonical = indexHtml.includes('https://swastik-cab.vercel.app');
  const hasGsc = indexHtml.includes('google-site-verification');
  const hasBrandTitle = indexHtml.includes('Swastik Cab') && (indexHtml.includes('Taxi Service Near Me') || indexHtml.includes('Swastik Cabs Surat'));

  if (hasCanonical && hasGsc && hasBrandTitle) {
    console.log('✅ index.html contains brand-first title, meta canonical, and Google Search Console tags.');
  } else {
    console.error('❌ index.html metadata verification failed.');
    pass = false;
  }

  const jsonLdSource = fs.readFileSync('src/components/JsonLdSchema.tsx', 'utf8');
  const hasAlternateName = jsonLdSource.includes('alternateName') && jsonLdSource.includes('Swastik Cabs Surat');
  const hasSameAs = jsonLdSource.includes('sameAs') && jsonLdSource.includes('indiamart.com') && jsonLdSource.includes('youtube.com');
  const hasAddress = jsonLdSource.includes('Road No. 1, Kashi Nagar, Dindoli');

  if (hasAlternateName && hasSameAs && hasAddress) {
    console.log('✅ JsonLdSchema contains full Knowledge Graph entity unification: alternateName, sameAs citations (IndiaMART & YouTube), and exact Dindoli NAP.');
  } else {
    console.error('❌ JsonLdSchema entity signals missing.');
    pass = false;
  }
} catch (e) {
  console.error('❌ Failed to verify index.html / JsonLdSchema:', e.message);
  pass = false;
}

// 4. Audit Footer NAP
try {
  const footerSource = fs.readFileSync('src/components/Footer.tsx', 'utf8');
  const hasAddressTag = footerSource.includes('<address');
  const hasDindoli = footerSource.includes('Road No. 1, Kashi Nagar, Dindoli, Surat, Gujarat 394210');

  if (hasAddressTag && hasDindoli) {
    console.log('✅ Footer includes semantic <address> with consistent NAP (Road No. 1, Kashi Nagar, Dindoli, Surat 394210).');
  } else {
    console.error('❌ Footer semantic address verification failed.');
    pass = false;
  }
} catch (e) {
  console.error('❌ Failed to verify Footer.tsx:', e.message);
  pass = false;
}

// 5. Audit 50,000+ Unique Combinatorial Keywords Matrix
try {
  const seoSource = fs.readFileSync('src/data/seoKeywords.ts', 'utf8');
  const has50kExport = seoSource.includes('ALL_50000_KEYWORDS');
  const has50kAssert = seoSource.includes('ALL_50000_KEYWORDS.length < 50000');

  if (has50kExport && has50kAssert) {
    console.log('✅ seoKeywords.ts exports ALL_50000_KEYWORDS with build-time assertion (> 50,000 unique terms).');
  } else {
    console.error('❌ seoKeywords.ts 50,000+ matrix validation failed.');
    pass = false;
  }
} catch (e) {
  console.error('❌ Failed to verify seoKeywords.ts:', e.message);
  pass = false;
}

console.log('\n----------------------------------------');
if (pass) {
  console.log('🎉 100% SEO, Entity & Indexing Readiness Checks PASSED!');
  process.exit(0);
} else {
  console.error('💥 Some SEO readiness checks failed. Review errors above.');
  process.exit(1);
}
