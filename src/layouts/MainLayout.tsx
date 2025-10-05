import { type ReactNode } from "react";
import { useShallow } from "zustand/react/shallow";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app";

interface IMainLayoutProps {
  children: [ReactNode, ReactNode, ReactNode, ReactNode, ReactNode];
}

const MainLayout = ({
  children: [header, left, builder, right, footer],
}: IMainLayoutProps) => {
  const [mode] = useAppStore(useShallow((state) => [state.mode]));

  return (
    <div
      className={cn(
        "grid h-[100svh] w-full [grid-template-columns:300px_1fr_300px] [grid-template-rows:auto_1fr_auto] [grid-template-areas:'header_header_header''left_builder_right''footer_footer_footer']",
        mode === "preview" &&
          "[grid-template-columns:1fr] [grid-template-areas:'header_header_header''builder_builder_builder''footer_footer_footer']",
      )}
    >
      <header className="border-b [grid-area:header]">{header}</header>

      <aside
        className={cn(
          "border-r [grid-area:left]",
          mode === "preview" && "hidden",
        )}
      >
        {left}
      </aside>

      <main className="flex h-full w-full justify-center overflow-auto [grid-area:builder]">
        {builder}
      </main>

      <aside
        className={cn(
          "overflow-auto border-l [grid-area:right]",
          mode === "preview" && "hidden",
        )}
      >
        {right}
      </aside>

      <footer className="border-t [grid-area:footer]">{footer}</footer>
    </div>
  );
};

export default MainLayout;
