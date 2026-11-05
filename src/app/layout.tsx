import type { Metadata } from "next";
import { Fira_Sans_Extra_Condensed, Lato } from "next/font/google";
import "./globals.css";

const firaSans = Fira_Sans_Extra_Condensed({
  variable: "--font-fira-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Forward Consulting Society",
  description:
    "The student-led consulting community across Lisbon, Paris, and Berlin.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${firaSans.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}