import {
  PanelBottomDashed,
  PanelLeftDashed,
  PanelRightDashed,
  PanelTopDashed,
  RotateCcw,
} from "lucide-react";
import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";
import type { Padding } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import InputWithButtons from "./InputWithButtons";
import { Button } from "./ui/button";

const ContainerPaddingSettings = () => {
  const [id, padding, setContainerPadding] = useAppStore(
    useShallow((state) => [
      state.selectedItem?.id,
      state.selectedItem?.container?.padding,
      state.setContainerPadding,
    ]),
  );

  if (!id) return null;

  const paddingTop = padding?.[0] || 0;
  const paddingRight = padding?.[1] || 0;
  const paddingBottom = padding?.[2] || 0;
  const paddingLeft = padding?.[3] || 0;

  const anyPadding = padding?.some((p) => p !== 0);

  const onPaddingChange = (padding: Padding): void => {
    setContainerPadding(id, padding);
  };

  const onResetPaddingButtonClick = (): void => {
    setContainerPadding(id, [0, 0, 0, 0]);
  };

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">
        <span>Padding</span>

        <TooltipProvider>
          {anyPadding && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="destructive"
                  className="size-5"
                  onClick={onResetPaddingButtonClick}
                >
                  <RotateCcw className="size-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Reset padding</TooltipContent>
            </Tooltip>
          )}
        </TooltipProvider>
      </p>

      <div className="flex flex-row gap-1">
        <div className="flex flex-col gap-3">
          <div className="flex flex-row gap-3">
            <InputWithButtons
              key="padding-top"
              label="Top"
              icon={<PanelTopDashed className="size-4" />}
              value={paddingTop}
              onChange={(value) => {
                onPaddingChange([
                  value,
                  paddingRight,
                  paddingBottom,
                  paddingLeft,
                ]);
              }}
            />

            <InputWithButtons
              key="padding-right"
              label="Right"
              icon={<PanelRightDashed className="size-4" />}
              value={paddingRight}
              onChange={(value) => {
                onPaddingChange([
                  paddingTop,
                  value,
                  paddingBottom,
                  paddingLeft,
                ]);
              }}
            />
          </div>

          <div className="flex flex-row gap-3">
            <InputWithButtons
              key="padding-bottom"
              label="Bottom"
              icon={<PanelBottomDashed className="size-4" />}
              value={paddingBottom}
              onChange={(value) => {
                onPaddingChange([paddingTop, paddingRight, value, paddingLeft]);
              }}
            />

            <InputWithButtons
              key="padding-left"
              label="Left"
              icon={<PanelLeftDashed className="size-4" />}
              value={paddingLeft}
              onChange={(value) => {
                onPaddingChange([
                  paddingTop,
                  paddingRight,
                  paddingBottom,
                  value,
                ]);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ContainerPaddingSettings);
