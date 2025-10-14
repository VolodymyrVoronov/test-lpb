import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import PageBgColorSettings from "./PageBgColorSettings";
import PageSpaceBetweenItemsSettings from "./PageSpaceBetweenItemsSettings";

const PageSettings = () => {
  const [itemsCount] = useAppStore(useShallow((state) => [state.items.length]));

  if (!itemsCount) return null;

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="font-semibold">Page</p>

      <div className="flex flex-col gap-2">
        <PageBgColorSettings />
        <PageSpaceBetweenItemsSettings />
      </div>
    </div>
  );
};

export default memo(PageSettings);
