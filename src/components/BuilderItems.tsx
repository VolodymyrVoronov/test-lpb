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

  return (
    <div
      className="flex flex-col"
      style={{
        gap: `${pageSettings.spaceBetweenItems}px`,
        backgroundColor: `rgba(${pageSettings.background.color}, ${pageSettings.background.opacity})`,
      }}
    >
      {children}
    </div>
  );
};

export default BuilderItems;
