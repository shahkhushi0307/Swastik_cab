export interface RobotsConfig {
  rules: {
    userAgent: string | string[];
    allow?: string | string[];
    disallow?: string | string[];
    crawlDelay?: number;
  }[];
  sitemap: string;
  host?: string;
}

export default function robots(): RobotsConfig {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: '/api/',
        crawlDelay: 1,
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Google-Extended',
          'ClaudeBot',
          'anthropic-ai',
          'Applebot-Extended',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://swastik-cab.vercel.app/sitemap.xml',
    host: 'https://swastik-cab.vercel.app',
  };
}
