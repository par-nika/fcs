import PublicPage from "@/components/PublicPage";

export default function AboutPage() {
  return (
    <PublicPage
      title="About FCS"
      description="Learn about our society, our mission, and how we approach consulting through collaboration and learning by doing."
    >
      <section className="max-w-3xl border-t border-[#171352]/15 pt-8">
        <h2 className="text-2xl font-bold text-[#171352]">
          Our mission and approach
        </h2>
        <p className="mt-4 leading-7 text-[#242424]/75">
          Content about the society’s mission, values, and approach will go here.
        </p>
      </section>
    </PublicPage>
  );
}