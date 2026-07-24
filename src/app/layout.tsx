import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ZAZA | No slips, all style.",
    template: "%s | ZAZA",
  },
  description:
    "ZAZA body fabric glue — the no-slip body adhesive that keeps fashion in place. Roll-on and precision tube for clothes that stay put.",
  keywords: ["ZAZA", "body adhesive", "fabric glue", "fashion tape", "no slip", "body glue"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} min-w-0 overflow-x-clip bg-nude-50 font-sans text-nude-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
