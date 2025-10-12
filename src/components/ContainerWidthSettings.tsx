import { Check, RotateCcw } from "lucide-react";
import { memo, useRef } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

const ContainerWidthSettings = () => {
  const [id, maxWidth, setContainerMaxWidth] = useAppStore(
    useShallow((state) => [
      state.selectedItem?.id,
      state.selectedItem?.container?.maxWidth,
      state.setContainerMaxWidth,
    ]),
  );

  const maxWithRef = useRef<HTMLInputElement>(null);

  if (!id) return null;

  const onWithApplyButtonClick = (): void => {
    if (maxWithRef.current) {
      const width = maxWithRef.current.valueAsNumber;

      setContainerMaxWidth(id, width);
    }
  };

  const onResetWidthButtonClick = (): void => {
    setContainerMaxWidth(id, 1200);
    if (maxWithRef.current) {
      maxWithRef.current.value = "1200";
    }
  };

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="font-semibold">Size</p>

      <div className="flex flex-row items-end gap-2">
        <label className="flex flex-col gap-1 text-sm">
          Max width (px)
          <Input
            ref={maxWithRef}
            type="number"
            defaultValue={maxWidth}
            className="border-input placeholder:text-muted-foreground focus:border-primary focus:ring-primary w-full rounded border bg-transparent px-2 py-1 text-sm shadow-sm focus:ring-1 disabled:cursor-not-allowed disabled:opacity-50"
            min={0}
          />
        </label>

        <Button variant="outline" size="icon" onClick={onWithApplyButtonClick}>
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
  );
};

export default memo(ContainerWidthSettings);
