import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import { IconArrowUpRight } from "@tabler/icons-react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer, LastUpdated, Layout, Navbar, ThemeSwitch } from "nextra-theme-docs";
import { Head, Search } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import "nextra-theme-docs/style.css";
import "./globals.css";

const geist = localFont({
  src: "../../assets/fonts/Geist-Variable.woff2",
  variable: "--font-study-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../../assets/fonts/GeistMono-Variable.woff2",
  variable: "--font-study-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Ágazati felkészülés | Jedlik Info",
    template: "%s | Jedlik Info",
  },
  description: "Magyar nyelvű informatika jegyzetek és gyakorlófeladatok az ágazati vizsgához.",
  icons: { icon: "/brand/jedlik-info-icon.svg" },
  appleWebApp: { title: "Jedlik Info Ágazati" },
};

function JedlikBrand({ withSection = false }: { withSection?: boolean }) {
  return (
    <span className="study-brand">
      <span className="study-brand-mark" aria-hidden="true">
        <Image src="/brand/jedlik-info-mark.svg" width={26} height={27} alt="" className="study-mark-light" />
        <Image src="/brand/jedlik-info-mark-dark.svg" width={26} height={27} alt="" className="study-mark-dark" />
      </span>
      <span className="study-brand-name">Jedlik Info</span>
      {withSection && <span className="study-brand-section">Ágazati</span>}
    </span>
  );
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu" dir="ltr" className={geist.variable + " " + geistMono.variable} suppressHydrationWarning>
      <Head color={{ hue: 219, saturation: 57, lightness: { light: 41, dark: 69 } }} />
      <body>
        <Layout
          navbar={
            <Navbar className="study-navbar" logo={<JedlikBrand withSection />}>
              <ThemeSwitch lite className="study-nav-theme" />
            </Navbar>
          }
          footer={
            <Footer className="study-footer">
              <div>
                <JedlikBrand />
                <p>Nem hivatalos, magánjellegű projekt.</p>
              </div>
              <a href="https://jedlik.info/">jedlik.info <IconArrowUpRight size={15} aria-hidden="true" /></a>
            </Footer>
          }
          search={
            <Search
              aria-label="Keresés a tananyagban"
              placeholder="Keresés…"
              emptyResult="Nincs találat."
              errorText="A keresőindex nem tölthető be."
              loading="Keresés…"
            />
          }
          docsRepositoryBase="https://github.com/Benceszalaiii/agazati"
          pageMap={await getPageMap()}
          themeSwitch={{ light: "Világos", dark: "Sötét", system: "Rendszer" }}
          lastUpdated={<LastUpdated locale="hu-HU">Utoljára frissítve</LastUpdated>}
          sidebar={{ autoCollapse: true, defaultMenuCollapseLevel: 1 }}
          toc={{ title: "Ezen az oldalon", backToTop: "Vissza az elejére" }}
          copyPageButton={false}
          editLink={false}
          feedback={{ content: null }}
        >
          {children}
        </Layout>
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics gaId="G-D3XNH4Q8XG" />
      </body>
    </html>
  );
}
