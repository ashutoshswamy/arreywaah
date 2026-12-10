import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Luckiest_Guy } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Chatbot } from "@/components/Chatbot";
import { GridPulse } from "@/components/GridPulse";
import { SmoothScroll } from "@/components/SmoothScroll";
import { company } from "@/lib/data";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const dm = DM_Sans({ variable: "--font-dm", subsets: ["latin"] });
// comic lettering (closest match to landing-bg): the opener's bark sign and the spin wheel
const comic = Luckiest_Guy({ weight: "400", variable: "--font-comic", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: "Arrey Waah Entertainment", template: "%s | Arrey Waah" },
  description: company.intro[0] + " " + company.intro[1],
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: company.name, url: "./" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${dm.variable} ${comic.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body>
        <GridPulse />
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
