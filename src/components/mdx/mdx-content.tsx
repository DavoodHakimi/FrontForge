import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx/mdx-components";

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none">
      <MDXRemote source={source} components={mdxComponents as MDXRemoteProps["components"]} />
    </div>
  );
}
