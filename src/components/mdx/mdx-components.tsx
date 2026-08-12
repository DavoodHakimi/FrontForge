import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mb-4 mt-8 text-2xl font-bold tracking-tight first:mt-0" {...props} />
  ),
  h2: (props) => (
    <h2 className="mb-3 mt-8 text-xl font-semibold tracking-tight border-b border-border pb-2" {...props} />
  ),
  h3: (props) => (
    <h3 className="mb-2 mt-6 text-lg font-semibold" {...props} />
  ),
  p: (props) => (
    <p className="mb-4 leading-7 text-muted-foreground" {...props} />
  ),
  ul: (props) => (
    <ul className="mb-4 ml-6 list-disc space-y-1 text-muted-foreground" {...props} />
  ),
  ol: (props) => (
    <ol className="mb-4 ml-6 list-decimal space-y-1 text-muted-foreground" {...props} />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  code: (props) => (
    <code
      className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mb-4 overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-sm"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="mb-4 border-l-4 border-primary pl-4 italic text-muted-foreground"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  a: (props) => (
    <a className="text-primary underline-offset-4 hover:underline" {...props} />
  ),
  hr: () => <hr className="my-8 border-border" />,
};
