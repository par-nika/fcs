import ReactMarkdown, { type Components } from "react-markdown";

// Styles for each Markdown element. Headings are scaled down because minutes
// sit inside a page that already has its own h1/h2.
const components: Components = {
  h1: ({ children }) => (
    <h3 className="mt-6 font-heading text-2xl font-bold uppercase text-navy first:mt-0">
      {children}
    </h3>
  ),
  h2: ({ children }) => (
    <h4 className="mt-6 font-heading text-xl font-bold uppercase text-navy first:mt-0">
      {children}
    </h4>
  ),
  h3: ({ children }) => (
    <h5 className="mt-5 font-bold text-navy first:mt-0">{children}</h5>
  ),
  h4: ({ children }) => (
    <h6 className="mt-5 font-bold text-navy first:mt-0">{children}</h6>
  ),
  h5: ({ children }) => <p className="mt-4 font-bold text-ink">{children}</p>,
  h6: ({ children }) => <p className="mt-4 font-bold text-ink">{children}</p>,
  p: ({ children }) => (
    <p className="mt-3 leading-relaxed first:mt-0">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-3 list-disc space-y-1 pl-6 first:mt-0">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-3 list-decimal space-y-1 pl-6 first:mt-0">{children}</ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-3 border-l-2 border-navy/30 pl-4 text-muted">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="bg-navy/6 px-1 font-mono text-[0.9em]">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="mt-3 overflow-x-auto bg-navy/6 p-3 text-sm">{children}</pre>
  ),
  hr: () => <hr className="my-6 border-navy/16" />,
  // Links always open in a new tab without giving that page access to ours.
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-navy underline underline-offset-4 hover:text-blue"
    >
      {children}
    </a>
  ),
};

/**
 * Renders member-written Markdown safely.
 * - Raw HTML is never rendered (react-markdown ignores it, and `skipHtml`
 *   drops it entirely).
 * - Unsafe link protocols such as `javascript:` are removed by
 *   react-markdown's default URL check.
 * - Images are not allowed, so minutes can't load content from other sites.
 * Works in Server and Client Components (no hooks).
 */
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="text-ink">
      <ReactMarkdown
        skipHtml
        disallowedElements={["img"]}
        unwrapDisallowed
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
