import PublicPage from "@/components/PublicPage";
import ChapterCard from "@/components/ChapterCard";

export default function ChaptersPage() {
  return (
    <PublicPage
      title="Our chapters"
      description="A student-led community connecting Lisbon, Paris, and Berlin."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {["Lisbon", "Paris", "Berlin"].map((chapter) => (
          <ChapterCard key={chapter} name={chapter} />
        ))}
      </div>
    </PublicPage>
  );
}