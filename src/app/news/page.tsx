import PublicPage from "@/components/PublicPage";

export default function NewsPage() {
  return (
    <PublicPage
      title="News & blog"
      description="Updates, stories, and perspectives from across FCS."
    >
      <p className="border-t border-[#171352]/15 pt-8 leading-7 text-[#242424]/75">
        News articles and blog posts will be added here.
      </p>
    </PublicPage>
  );
}