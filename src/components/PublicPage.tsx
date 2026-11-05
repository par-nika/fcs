import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";

type PublicPageProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export default function PublicPage({
  title,
  description,
  children,
}: PublicPageProps) {
  return (
    <>
      <Navbar />

      <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1800ad]">
          Forward Consulting Society
        </p>

        <h1 className="text-4xl font-bold leading-tight text-[#171352] md:text-6xl">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#242424]/75">
          {description}
        </p>

        <div className="mt-12">{children}</div>
      </main>
    </>
  );
}