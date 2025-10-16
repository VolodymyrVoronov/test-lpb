import { useShallow } from "zustand/react/shallow";
import { type ReactNode } from "react";

import { useAppStore } from "@/store/app";

interface IBuilderItemsProps {
  children: ReactNode;
}

const BuilderItems = ({ children }: IBuilderItemsProps) => {
  const [pageSettings] = useAppStore(
    useShallow((state) => [state.pageSettings]),
  );

  const hasBgColor = pageSettings?.background?.color;
  const bgColor = hasBgColor
    ? `rgba(${pageSettings.background.color}, ${pageSettings.background.opacity})`
    : "";

  return (
    <div
      className="flex flex-col"
      style={{
        gap: `${pageSettings.spaceBetweenItems}px`,
        backgroundColor: bgColor,
      }}
    >
      {children}
    </div>
  );
};

export default BuilderItems;
