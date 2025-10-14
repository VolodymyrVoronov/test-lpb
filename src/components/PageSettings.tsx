import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import PageBgColorSettings from "./PageBgColorSettings";

const PageSettings = () => {
  const [
    itemsCount,
    pageSettings,
    setPageSpaceBetweenItems,
    setPageBackgroundColor,
    setPageBackgroundOpacity,
  ] = useAppStore(
    useShallow((state) => [
      state.items.length,
      state.pageSettings,
      state.setPageSpaceBetweenItems,
      state.setPageBackgroundColor,
      state.setPageBackgroundOpacity,
    ]),
  );

  if (!itemsCount) return null;

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="font-semibold">Page</p>

      <PageBgColorSettings />
    </div>
  );
};

export default memo(PageSettings);
