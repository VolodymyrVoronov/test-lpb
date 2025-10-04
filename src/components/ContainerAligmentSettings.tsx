import {
  AlignEndVertical,
  AlignHorizontalSpaceAround,
  AlignStartVertical,
} from "lucide-react";
import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";
import type { ContentAlignment } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "./ui/button";

const ContainerAlignmentSettings = () => {
  const [id, contentAlignment, setContainerAlignment] = useAppStore(
    useShallow((state) => [
      state.selectedItem?.id,
      state.selectedItem?.container?.contentAlignment,
      state.setContainerAlignment,
    ]),
  );

  if (!id) return null;

  const onAlignmentButtonClick = (alignment: ContentAlignment): void => {
    setContainerAlignment(id, alignment);
  };

  return (
    <TooltipProvider>
      <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
        <p className="font-semibold">Alignment</p>

        <div className="flex flex-row gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant={
                  contentAlignment === "flex-start" ? "default" : "outline"
                }
                onClick={() => onAlignmentButtonClick("flex-start")}
              >
                <AlignStartVertical />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Left</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant={contentAlignment === "center" ? "default" : "outline"}
                onClick={() => onAlignmentButtonClick("center")}
              >
                <AlignHorizontalSpaceAround />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Center</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant={
                  contentAlignment === "flex-end" ? "default" : "outline"
                }
                onClick={() => onAlignmentButtonClick("flex-end")}
              >
                <AlignEndVertical />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Right</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default memo(ContainerAlignmentSettings);
