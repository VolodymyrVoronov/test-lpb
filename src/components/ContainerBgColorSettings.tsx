import { Check, RotateCw, XIcon } from "lucide-react";
import { memo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { hexToRgbObject, rgbToHex } from "@/helpers";
import { useAppStore } from "@/store/app";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";

const ContainerBgColorSettings = () => {
  const [id, color, opacity, setBgColor, setBgColorOpacity] = useAppStore(
    useShallow((state) => [
      state.selectedItem?.id,
      state.selectedItem?.container?.background.color,
      state.selectedItem?.container?.background.opacity,
      state.setBgColor,
      state.setBgColorOpacity,
    ]),
  );

  const colorRef = useRef<HTMLInputElement>(null);

  const [localOpacity, setLocalOpacity] = useState(opacity);

  const [openColorPopover, setOpenColorPopover] = useState(false);
  const [openOpacityPopover, setOpenOpacityPopover] = useState(false);

  if (!id) return null;

  const onApplyColorButtonClick = (): void => {
    if (colorRef.current) {
      const color = colorRef.current.value;
      const rgb = hexToRgbObject(color);
      setBgColor(id, rgb);
    }
  };

  const onApplyOpacityButtonClick = (): void => {
    if (localOpacity) {
      setBgColorOpacity(id, localOpacity);
    }
  };

  const onCloseColorPopover = (): void => {
    setOpenColorPopover(false);
  };

  const onCloseOpacityPopover = (): void => {
    setOpenOpacityPopover(false);
  };

  const onResetColorButtonClick = (): void => {
    setBgColor(id, "");
    setOpenColorPopover(false);
    colorRef.current!.value = "";
  };

  const onResetOpacityButtonClick = (): void => {
    setBgColorOpacity(id, 1);
    setOpenOpacityPopover(false);
    setLocalOpacity(1);
  };

  const colorAsHex = rgbToHex(color);

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">
        Background Color
      </p>

      <div className="flex flex-row justify-between gap-2">
        <div className="flex w-full flex-row items-center gap-2">
          <Popover open={openColorPopover} onOpenChange={setOpenColorPopover}>
            <PopoverTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 cursor-pointer"
              >
                <span>Color:</span>
                <span
                  className="ml-2 h-4 w-full"
                  style={{ backgroundColor: colorAsHex }}
                />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-fit">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="color"
                  className="w-full cursor-pointer text-center font-semibold"
                >
                  {colorAsHex}

                  <input
                    ref={colorRef}
                    id="color"
                    className="w-full cursor-pointer"
                    type="color"
                    defaultValue={colorAsHex}
                  />
                </label>

                <div className="flex w-full flex-row justify-center gap-2">
                  <Button
                    className="size-8"
                    size="icon"
                    onClick={onApplyColorButtonClick}
                    variant="outline"
                  >
                    <Check />
                  </Button>

                  <Button
                    className="size-8"
                    size="icon"
                    onClick={onCloseColorPopover}
                    variant="outline"
                  >
                    <XIcon />
                  </Button>

                  <Button
                    className="size-8"
                    size="icon"
                    onClick={onResetColorButtonClick}
                    variant="destructive"
                  >
                    <RotateCw />
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <Popover
            open={openOpacityPopover}
            onOpenChange={setOpenOpacityPopover}
          >
            <PopoverTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 cursor-pointer"
              >
                <span>Opacity:</span>
                <span className="ml-2 font-semibold">{opacity}</span>
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-fit">
              <div className="flex flex-col gap-2">
                <div className="flex flex-row items-center gap-2">
                  <label htmlFor="opacity" className="font-semibold">
                    {localOpacity}
                  </label>

                  <Slider
                    id="opacity"
                    onValueCommit={(value) => setLocalOpacity(value[0])}
                    defaultValue={[opacity || 0]}
                    min={0}
                    max={1}
                    step={0.01}
                    className="w-full"
                  />
                </div>

                <div className="flex w-full flex-row justify-center gap-2">
                  <Button
                    className="size-8"
                    size="icon"
                    onClick={onApplyOpacityButtonClick}
                    variant="outline"
                  >
                    <Check />
                  </Button>

                  <Button
                    className="size-8"
                    size="icon"
                    onClick={onCloseOpacityPopover}
                    variant="outline"
                  >
                    <XIcon />
                  </Button>

                  <Button
                    className="size-8"
                    size="icon"
                    onClick={onResetOpacityButtonClick}
                    variant="destructive"
                  >
                    <RotateCw />
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
};

export default memo(ContainerBgColorSettings);
