import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useShallow } from "zustand/react/shallow";

import { calculateContainerWidth } from "@/helpers";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app";

interface ShadowWrapperProps {
  children: React.ReactNode;
}

const ShadowWrapper = ({ children }: ShadowWrapperProps) => {
  const [device, items, exporting, setHtmlToCompile] = useAppStore(
    useShallow((state) => [
      state.device,
      state.items,
      state.exporting,
      state.setHtmlToCompile,
    ]),
  );

  const hostRef = useRef<HTMLDivElement>(null);
  const shadowRootRef = useRef<ShadowRoot | null>(null);

  const [mountNode, setMountNode] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hostRef.current) return;

    if (!shadowRootRef.current) {
      shadowRootRef.current = hostRef.current.attachShadow({ mode: "open" });

      const tailwindLink = document.createElement("link");
      tailwindLink.rel = "stylesheet";
      tailwindLink.href = "/builder.css";
      shadowRootRef.current.appendChild(tailwindLink);

      const container = document.createElement("div");
      container.id = "builder";
      container.style.width = "100%";
      container.style.display = "flex";
      container.style.flexDirection = "column";
      shadowRootRef.current.appendChild(container);

      setMountNode(container);
    }
  }, []);

  useEffect(() => {
    if (shadowRootRef.current) {
      if (exporting) {
        const builder = shadowRootRef.current.getElementById("builder");
        const builderClone = builder?.cloneNode(true) as HTMLElement;

        const builderItems = builderClone.querySelectorAll("#builder-item");
        const builderItemsButtons = builderClone.querySelectorAll(
          "#builder-item-buttons",
        );

        const elementsToDelete = builderClone.querySelectorAll(
          '[id^="DndLiveRegion-"]',
        );

        elementsToDelete.forEach((el) => el.remove());
        builderItems.forEach((item) => {
          item.setAttribute("style", "outline: none;");
        });
        builderItemsButtons.forEach((btn) =>
          btn.setAttribute("style", "display: none;"),
        );

        const html = builderClone?.innerHTML || "";

        console.log(builderItems, builderItemsButtons);

        setHtmlToCompile(html);
      }
    }
  }, [mountNode, items, exporting, setHtmlToCompile]);

  return (
    <div
      ref={hostRef}
      className={cn(
        "flex h-full flex-col items-center-safe",
        calculateContainerWidth(device),
      )}
    >
      {mountNode ? createPortal(children, mountNode) : null}
    </div>
  );
};

export default ShadowWrapper;
