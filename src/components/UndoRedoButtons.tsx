import { Redo2, Undo2 } from "lucide-react";

import { useAppStore } from "@/store/app";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "./ui/button";

const UndoRedoButtons = () => {
  const { undo, redo } = useAppStore.temporal.getState();

  const onUndoButtonClick = (): void => {
    undo();
  };

  const onRedoButtonClick = (): void => {
    redo();
  };

  return (
    <TooltipProvider>
      <div className="flex gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" onClick={onUndoButtonClick}>
              <Undo2 className="h-4 w-4" />
              <span className="sr-only">Undo</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Undo</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" onClick={onRedoButtonClick}>
              <Redo2 className="h-4 w-4" />
              <span className="sr-only">Redo</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Redo</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
};

export default UndoRedoButtons;
