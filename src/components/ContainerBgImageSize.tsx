import { memo, useCallback, useMemo, useState } from "react";

import type { BackgroundSize } from "@/types";

import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";

interface IContainerBgImageSizeProps {
  id: string;
  size?: BackgroundSize;

  onBgImageSizeChange: (id: string, size: BackgroundSize) => void;
}

const ContainerBgImageSize = ({
  id,
  size,

  onBgImageSizeChange,
}: IContainerBgImageSizeProps) => {
  const initSize = typeof size === "number" ? size : 0;

  const [bgSize, setBgSize] = useState(initSize);

  const bgSizes = useMemo(
    () => [
      {
        id: "auto",
        label: "Auto",
        onClick: () => onBgImageSizeChange(id, "auto"),
      },
      {
        id: "cover",
        label: "Cover",
        onClick: () => onBgImageSizeChange(id, "cover"),
      },
      {
        id: "contain",
        label: "Contain",
        onClick: () => onBgImageSizeChange(id, "contain"),
      },
    ],
    [id, onBgImageSizeChange],
  );

  const onSaveSizeButtonClick = useCallback((): void => {
    onBgImageSizeChange(id, bgSize);
  }, [bgSize, id, onBgImageSizeChange]);

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs">Size:</span>

      <div className="flex flex-row flex-wrap gap-1">
        {bgSizes.map((bgSize) => (
          <Button
            size="sm"
            className="h-7 flex-grow"
            key={bgSize.id}
            variant={bgSize.id === size ? "default" : "outline"}
            onClick={() => {
              bgSize.onClick();
              setBgSize(0);
            }}
          >
            {bgSize.label}
          </Button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-1">
        <span className="text-xs">Custom:</span>

        <div className="flex flex-row gap-1">
          <Input
            className="h-8"
            type="number"
            min={0}
            value={bgSize}
            onChange={(e) => setBgSize(e.target.valueAsNumber)}
          />
          <Button
            size="sm"
            className="h-8"
            onClick={onSaveSizeButtonClick}
            disabled={!bgSize}
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default memo(ContainerBgImageSize);
