"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DomViewer() {
  const [selected, setSelected] = useState<string | null>(null);

  const tree = {
    html: ["head", "body"],
    head: ["title", "meta"],
    body: ["header", "main", "footer"],
    main: ["h1", "p", "div"],
    div: ["button"],
  };

  function renderNode(tag: string, depth = 0): React.ReactNode {
    const children = tree[tag as keyof typeof tree] as string[] | undefined;
    const isSelected = selected === tag;

    return (
      <div key={tag} style={{ marginLeft: depth * 16 }}>
        <button
          type="button"
          onClick={() => setSelected(tag)}
          className={`rounded px-2 py-0.5 font-mono text-sm transition-colors ${
            isSelected
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted text-foreground"
          }`}
        >
          &lt;{tag}&gt;
        </button>
        {children?.map((child) => renderNode(child, depth + 1))}
        <div style={{ marginLeft: depth * 16 }} className="font-mono text-sm text-muted-foreground">
          &lt;/{tag}&gt;
        </div>
      </div>
    );
  }

  return (
    <Card className="my-6">
      <CardHeader>
        <CardTitle className="text-base">DOM Tree Viewer</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-muted-foreground">
          Click any element to select it. The DOM is a tree of nodes — each HTML tag is a node with
          parent-child relationships, similar to a file system or JSON tree.
        </p>
        <div className="rounded-lg border border-border bg-muted/30 p-4 font-mono text-sm">
          {renderNode("html")}
        </div>
        {selected && (
          <p className="mt-3 text-sm">
            Selected: <code className="rounded bg-muted px-1.5 py-0.5">&lt;{selected}&gt;</code>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
