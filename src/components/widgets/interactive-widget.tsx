"use client";

import type { InteractiveWidget } from "@/types/lesson";
import { DomViewer } from "./dom-viewer";
import { BoxModelDemo } from "./box-model-demo";
import { FlexboxPlayground } from "./flexbox-playground";
import { EventLoopSimulator } from "./event-loop-simulator";
import { Card, CardContent } from "@/components/ui/card";

const WIDGETS: Record<InteractiveWidget, React.ComponentType> = {
  "dom-viewer": DomViewer,
  "box-model": BoxModelDemo,
  "flexbox-playground": FlexboxPlayground,
  "grid-playground": FlexboxPlayground,
  "responsive-viewer": BoxModelDemo,
  "event-loop": EventLoopSimulator,
  "react-render": DomViewer,
  "routing-visualizer": DomViewer,
};

export function InteractiveWidget({ type }: { type: InteractiveWidget }) {
  const Widget = WIDGETS[type];

  if (!Widget) {
    return (
      <Card className="my-6">
        <CardContent className="py-6 text-sm text-muted-foreground">
          Interactive widget &quot;{type}&quot; coming soon.
        </CardContent>
      </Card>
    );
  }

  return <Widget />;
}
