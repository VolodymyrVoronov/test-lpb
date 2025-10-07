import { Redo2, Undo2 } from "lucide-react";
import { memo } from "react";

import useTemporalStore from "@/hooks/useTemporalStore";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "./ui/button";

const UndoRedoButtons = () => {
  const { undo, redo, pastStates, futureStates } = useTemporalStore(
    (state) => state,
  );

  const onUndoButtonClick = (): void => {
    undo();
  };

  const onRedoButtonClick = (): void => {
    redo();
  };

  const isUndoDisabled = pastStates.length === 0;
  const isRedoDisabled = futureStates.length === 0;

  return (
    <div className="flex gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            onClick={onUndoButtonClick}
            disabled={isUndoDisabled}
          >
            <Undo2 className="h-4 w-4" />
            <span className="sr-only">Undo</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>Undo</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            onClick={onRedoButtonClick}
            disabled={isRedoDisabled}
          >
            <Redo2 className="h-4 w-4" />
            <span className="sr-only">Redo</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>Redo</TooltipContent>
      </Tooltip>
    </div>
  );
};

export default memo(UndoRedoButtons);
