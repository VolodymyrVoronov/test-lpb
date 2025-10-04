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
import { memo, useMemo } from "react";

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
  const bgPositions = useMemo(
    () => [
      {
        id: "top left",
        icon: <SquareArrowUpLeft className="size-6" />,
        label: "Top left",
        onClick: () => onBgImagePositionChange(id, "top left"),
      },
      {
        id: "top",
        icon: <SquareArrowUp className="size-6" />,
        label: "Top",
        onClick: () => onBgImagePositionChange(id, "top"),
      },
      {
        id: "top right",
        icon: <SquareArrowUpRight className="size-6" />,
        label: "Top right",
        onClick: () => onBgImagePositionChange(id, "top right"),
      },
      {
        id: "left",
        icon: <SquareArrowLeft className="size-6" />,
        label: "Left",
        onClick: () => onBgImagePositionChange(id, "left"),
      },
      {
        id: "center",
        icon: <SquareSquare className="size-6" />,
        label: "Center",
        onClick: () => onBgImagePositionChange(id, "center"),
      },
      {
        id: "right",
        icon: <SquareArrowRight className="size-6" />,
        label: "Right",
        onClick: () => onBgImagePositionChange(id, "right"),
      },
      {
        id: "bottom left",
        icon: <SquareArrowDownLeft className="size-6" />,
        label: "Bottom left",
        onClick: () => onBgImagePositionChange(id, "bottom left"),
      },
      {
        id: "bottom",
        icon: <SquareArrowDown className="size-6" />,
        label: "Bottom",
        onClick: () => onBgImagePositionChange(id, "bottom"),
      },
      {
        id: "bottom right",
        icon: <SquareArrowDownRight className="size-6" />,
        label: "Bottom right",
        onClick: () => onBgImagePositionChange(id, "bottom right"),
      },
    ],
    [id, onBgImagePositionChange],
  );

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs">Position:</span>

      <div className="grid grid-cols-3 grid-rows-3 gap-1">
        {bgPositions.map(({ id, icon, label, onClick }) => (
          <Button
            key={id}
            size="icon"
            variant={selectedPosition === id ? "default" : "outline"}
            onClick={onClick}
          >
            {icon}
            <span className="sr-only">{label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default memo(ContainerBgImagePositionButtons);
