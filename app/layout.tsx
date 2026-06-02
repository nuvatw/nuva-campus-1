import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { Providers } from "@/app/components/Providers";
import { fontVariables, primaryFont } from "./fonts";
import SitePasswordGate from "@/app/components/SitePasswordGate";

export const metadata: Metadata = {
  title: "nuva Campus",
  description: "nuva 校園計劃互動區",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAFAF9",
};

const legacyDomains = new Set(["www.nuvanuvanuva.com", "nuvanuvanuva.com"]);

function normalizeHost(host: string | null) {
  return host?.split(":")[0]?.trim().toLowerCase() ?? "";
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 從環境變數取得 Supabase URL（用於 preconnect）
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseHost = supabaseUrl ? new URL(supabaseUrl).host : null;
  const requestHeaders = await headers();
  const isLegacyDomain = legacyDomains.has(normalizeHost(requestHeaders.get("host")));
  const content = (
    <main id="main-content" tabIndex={-1} className="outline-none">
      {children}
    </main>
  );

  return (
    <html lang="zh-TW" className={fontVariables}>
      <head>
        {/* 預連接 Supabase API */}
        {supabaseHost && (
          <>
            <link rel="preconnect" href={`https://${supabaseHost}`} />
            <link rel="dns-prefetch" href={`https://${supabaseHost}`} />
          </>
        )}

        {/* 預連接 Google Fonts（由 next/font 管理，但 preconnect 可以加速） */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${primaryFont} antialiased bg-bg-primary text-text-primary`}>
        {/* Skip Link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:outline-none"
        >
          跳至主要內容
        </a>

        <Providers>
          {isLegacyDomain ? content : <SitePasswordGate>{content}</SitePasswordGate>}
        </Providers>
      </body>
    </html>
  );
}
