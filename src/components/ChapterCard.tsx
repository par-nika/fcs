type ChapterCardProps = {
    name: string;
  };

  export default function ChapterCard({ name }: ChapterCardProps) {
    return (
      <article className="border border-[#171352]/15 bg-[#f8f7f2] p-6">
        <h3 className="text-lg font-semibold text-[#171352]">{name}</h3>
        <p className="mt-2 text-sm text-[#242424]/70">
          Chapter information coming soon.
        </p>
      </article>
    );
  }