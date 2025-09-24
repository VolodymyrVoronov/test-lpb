import type { ReactNode } from "react";
import { useShallow } from "zustand/react/shallow";

import { calculateContainerWidth } from "@/helpers";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app";

interface IBuilderWrapperProps {
  children: ReactNode;
}

const BuilderWrapper = ({ children }: IBuilderWrapperProps) => {
  const [device] = useAppStore(useShallow((state) => [state.device]));

  return (
    <div className={cn("h-full", calculateContainerWidth(device))}>
      {children}
    </div>
  );
};

export default BuilderWrapper;
