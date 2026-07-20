import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: "Aya Benohoud — Software Engineering Portfolio",
  description:
    "Busy building real software for my future. A portfolio of projects across cloud computing, software engineering, automation tools and intelligent web apps by Aya Benohoud.",
  openGraph: {
    title: "Aya Benohoud — Software Engineering Portfolio",
    description:
      "Projects across cloud computing, software engineering, automation tools and intelligent web apps.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Enable reveal animations only when JS is present, and guarantee
            content is revealed within 2s even if hydration never runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');window.setTimeout(function(){var e=document.querySelectorAll('.reveal');for(var i=0;i<e.length;i++){e[i].classList.add('reveal--in');}},2000);",
          }}
        />
        {children}
      </body>
    </html>
  );
}
