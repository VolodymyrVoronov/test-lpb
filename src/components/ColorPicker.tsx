import { Check, RotateCw, XIcon } from "lucide-react";
import { useId, useRef, useState } from "react";

import { hexToRgbObject, rgbToHex } from "@/helpers";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./ui/button";

interface IColorPickerProps {
  title?: string;
  color: string;

  onColorApplied: (color: string) => void;
  onColorReset: () => void;
}

const ColorPicker = ({
  title = "Color",
  color,

  onColorApplied,
  onColorReset,
}: IColorPickerProps) => {
  const id = useId();

  const colorRef = useRef<HTMLInputElement>(null);

  const [openColorPopover, setOpenColorPopover] = useState(false);

  const onApplyColorButtonClick = (): void => {
    if (colorRef.current) {
      const color = colorRef.current.value;
      const rgb = hexToRgbObject(color);
      onColorApplied(rgb);
    }
  };

  const onCloseColorPopover = (): void => {
    setOpenColorPopover(false);
  };

  const onResetColorButtonClick = (): void => {
    onColorReset();
    setOpenColorPopover(false);
    colorRef.current!.value = "";
  };

  const colorAsHex = rgbToHex(color);

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">{title}</p>

      <div className="flex flex-row justify-between gap-2">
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
                htmlFor={`color-${id}`}
                className="w-full cursor-pointer text-center font-semibold"
              >
                {colorAsHex}

                <input
                  ref={colorRef}
                  id={`color-${id}`}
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
      </div>
    </div>
  );
};

export default ColorPicker;
