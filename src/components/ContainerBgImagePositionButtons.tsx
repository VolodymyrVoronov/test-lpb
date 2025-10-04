import {
  SquareArrowDown,
  SquareArrowDownLeft,
  SquareArrowDownRight,
  SquareArrowLeft,
  SquareArrowRight,
  SquareArrowUp,
  SquareArrowUpLeft,
  SquareArrowUpRight,
  SquareSquare,
} from "lucide-react";

import type { BackgroundPosition } from "@/types";

import { Button } from "./ui/button";

interface IContainerBgImagePositionButtonsProps {
  id: string;
  selectedPosition?: BackgroundPosition;

  onBgImagePositionChange: (id: string, position: BackgroundPosition) => void;
}

const ContainerBgImagePositionButtons = ({
  id,
  selectedPosition,

  onBgImagePositionChange,
}: IContainerBgImagePositionButtonsProps) => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs">Position:</span>

      <div className="grid grid-cols-3 grid-rows-3 gap-1">
        <Button
          size="icon"
          variant={selectedPosition === "top left" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "top left")}
        >
          <SquareArrowUpLeft className="size-6" />
          <span className="sr-only">Top left</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "top" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "top")}
        >
          <SquareArrowUp className="size-6" />
          <span className="sr-only">Top</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "top right" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "top right")}
        >
          <SquareArrowUpRight className="size-6" />
          <span className="sr-only">Top right</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "left" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "left")}
        >
          <SquareArrowLeft className="size-6" />
          <span className="sr-only">Left</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "center" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "center")}
        >
          <SquareSquare className="size-6" />
          <span className="sr-only">Center</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "right" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "right")}
        >
          <SquareArrowRight className="size-6" />
          <span className="sr-only">Right</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "bottom left" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "bottom left")}
        >
          <SquareArrowDownLeft className="size-6" />
          <span className="sr-only">Bottom left</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "bottom" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "bottom")}
        >
          <SquareArrowDown className="size-6" />
          <span className="sr-only">Bottom</span>
        </Button>

        <Button
          size="icon"
          variant={selectedPosition === "bottom right" ? "default" : "outline"}
          onClick={() => onBgImagePositionChange(id, "bottom right")}
        >
          <SquareArrowDownRight className="size-6" />
          <span className="sr-only">Bottom right</span>
        </Button>
      </div>
    </div>
  );
};

export default ContainerBgImagePositionButtons;
