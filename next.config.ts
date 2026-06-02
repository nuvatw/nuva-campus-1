import type { NextConfig } from "next";

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

type HostCondition = {
  type: 'host';
  value: string;
};

type HeaderCondition = {
  type: 'header';
  key: string;
  value: string;
};

type Rewrite = {
  source: string;
  destination: string;
  has?: Array<HostCondition | HeaderCondition>;
};

type Redirect = Awaited<ReturnType<NonNullable<NextConfig['redirects']>>>[number];

const legacyDomainHosts: HostCondition[] = [
  { type: 'host', value: 'www.nuvanuvanuva.com' },
  { type: 'host', value: 'nuvanuvanuva.com' },
];

const legacyDomainRewrites: Rewrite[] = [
  {
    source: '/:path*',
    has: [
      { type: 'host', value: 'www.nuvanuvanuva.com' },
      { type: 'header', key: 'accept', value: '.*text/html.*' },
    ],
    destination: '/moved',
  },
  {
    source: '/:path*',
    has: [
      { type: 'host', value: 'nuvanuvanuva.com' },
      { type: 'header', key: 'accept', value: '.*text/html.*' },
    ],
    destination: '/moved',
  },
];

function skipLegacyDomains(redirects: Redirect[]): Redirect[] {
  return redirects.map((redirect) => ({
    ...redirect,
    missing: [...(redirect.missing ?? []), ...legacyDomainHosts],
  }));
}

const nextConfig: NextConfig = {
  // 效能優化
  experimental: {
    // 優化特定套件的 imports
    optimizePackageImports: ['@supabase/supabase-js', 'swr'],
  },

  // 圖片優化
  images: {
    // 圖片格式優先順序：AVIF > WebP > 原始格式
    formats: ['image/avif', 'image/webp'],

    // 響應式斷點：對應常見螢幕寬度
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],

    // 小尺寸圖片：用於頭像、縮圖等
    imageSizes: [16, 32, 48, 64, 96, 128, 256],

    // 快取時間：7 天（平衡新鮮度與效能）
    minimumCacheTTL: 60 * 60 * 24 * 7, // 7 days

    // 允許的外部圖片來源
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },

  // 快取標頭
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|gif|ico|webp)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // 舊路由重導
  async redirects() {
    return skipLegacyDomains([
      {
        source: '/ambassador',
        destination: '/ambassadors',
        permanent: true,
      },
      {
        source: '/ambassador/:path*',
        destination: '/ambassadors/:path*',
        permanent: true,
      },
      {
        source: '/recruit',
        destination: '/ambassadors',
        permanent: true,
      },
      {
        source: '/guardian',
        destination: '/ambassadors',
        permanent: true,
      },
      {
        source: '/guardian/:path*',
        destination: '/ambassadors',
        permanent: true,
      },
      {
        source: '/nunu',
        destination: '/ambassadors',
        permanent: true,
      },
      {
        source: '/nunu/:path*',
        destination: '/ambassadors',
        permanent: true,
      },
    ]);
  },

  async rewrites() {
    return {
      beforeFiles: legacyDomainRewrites,
    };
  },

  // 壓縮
  compress: true,

  // 減少 bundle 大小
  productionBrowserSourceMaps: false,
};

export default withBundleAnalyzer(nextConfig);
