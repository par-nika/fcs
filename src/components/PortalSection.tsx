type PortalSectionProps = {
    title: string;
    description: string;
    children?: React.ReactNode;
  };
  
  export default function PortalSection({
    title,
    description,
    children,
  }: PortalSectionProps) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1800ad]">
          Member portal
        </p>
  
        <h1 className="mt-3 text-4xl font-bold text-[#171352]">
          {title}
        </h1>
  
        <p className="mt-4 max-w-2xl leading-7 text-[#242424]/75">
          {description}
        </p>
  
        <section className="mt-10">
          {children}
        </section>
      </main>
    );
  }