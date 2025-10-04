import {
  AlignEndVertical,
  AlignHorizontalSpaceAround,
  AlignStartVertical,
} from "lucide-react";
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
  const [selectedItem, setContainerAlignment] = useAppStore(
    useShallow((state) => [state.selectedItem, state.setContainerAlignment]),
  );

  if (!selectedItem) return null;

  const onAlignmentButtonClick = (alignment: ContentAlignment): void => {
    setContainerAlignment(selectedItem.id, alignment);
  };

  return (
    <TooltipProvider>
      <div className="flex flex-col gap-1 p-1">
        <p className="font-semibold">Alignment</p>

        <div className="flex flex-row gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant={
                  selectedItem.container?.contentAlignment === "flex-start"
                    ? "default"
                    : "outline"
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
                variant={
                  selectedItem.container?.contentAlignment === "center"
                    ? "default"
                    : "outline"
                }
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
                  selectedItem.container?.contentAlignment === "flex-end"
                    ? "default"
                    : "outline"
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

export default ContainerAlignmentSettings;
