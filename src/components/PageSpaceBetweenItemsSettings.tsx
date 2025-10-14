import { Check, RotateCcw } from "lucide-react";
import { memo, useLayoutEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

const SPACES = [
  0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76,
];

const PageSpaceBetweenItemsSettings = () => {
  const [spaceBetweenItems, setPageSpaceBetweenItems] = useAppStore(
    useShallow((state) => [
      state.pageSettings.spaceBetweenItems,
      state.setPageSpaceBetweenItems,
    ]),
  );

  const [space, setSpace] = useState(spaceBetweenItems);

  const onSpaceButtonClick = (value: number): void => {
    setPageSpaceBetweenItems(value);
  };

  const onSpaceInputChange = (value: number): void => {
    setSpace(value);
  };

  const onWithApplyButtonClick = (): void => {
    setPageSpaceBetweenItems(space);
  };

  const onResetWidthButtonClick = (): void => {
    setPageSpaceBetweenItems(0);
    setSpace(0);
  };

  useLayoutEffect(() => {
    setSpace(spaceBetweenItems);
  }, [spaceBetweenItems]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1">
        <p className="flex flex-row items-center gap-1 text-xs">
          Space Between Items (px)
        </p>

        <div className="flex flex-row flex-wrap gap-1">
          {SPACES.map((space) => (
            <Button
              size="icon"
              key={space}
              onClick={() => onSpaceButtonClick(space)}
              variant={spaceBetweenItems === space ? "default" : "outline"}
              className="flex aspect-square size-6 items-center justify-center rounded-md text-xs"
            >
              {space}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex flex-row items-end gap-2">
          <label className="flex flex-col gap-1 text-xs">
            Custom Space (px)
            <Input
              type="number"
              value={space}
              onChange={(e) => onSpaceInputChange(e.target.valueAsNumber)}
            />
          </label>

          <Button
            variant="outline"
            size="icon"
            onClick={onWithApplyButtonClick}
          >
            <Check />
          </Button>

          <Button
            variant="destructive"
            size="icon"
            onClick={onResetWidthButtonClick}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default memo(PageSpaceBetweenItemsSettings);
