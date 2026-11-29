import type { Metadata } from "next";
import {
  Fira_Code,
  Fira_Sans_Extra_Condensed,
  Lato,
  Special_Elite,
} from "next/font/google";
import "./globals.css";

// Headings (font-heading). 800 is the display weight from the style sheet.
const firaSans = Fira_Sans_Extra_Condensed({
  variable: "--font-fira-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Body text (font-sans, the default).
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Small uppercase labels, kickers, metadata (font-mono). Variable font.
const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

// Stand-in for True Typewriter, which isn't on Google Fonts (font-typewriter).
// Short decorative notes only, never UI.
const specialElite = Special_Elite({
  variable: "--font-special-elite",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Forward's Consulting Society",
  description:
    "The student-led consulting community across Lisbon, Paris, and Berlin.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${firaSans.variable} ${lato.variable} ${firaCode.variable} ${specialElite.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}