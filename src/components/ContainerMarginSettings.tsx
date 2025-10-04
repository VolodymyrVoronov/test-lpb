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
import type { Margin } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import InputWithButtons from "./InputWithButtons";
import { Button } from "./ui/button";

const ContainerMarginSettings = () => {
  const [id, margin, setContainerMargin] = useAppStore(
    useShallow((state) => [
      state.selectedItem?.id,
      state.selectedItem?.container?.margin,
      state.setContainerMargin,
    ]),
  );

  if (!id) return null;

  const marginTop = margin?.[0] || 0;
  const marginRight = margin?.[1] || 0;
  const marginBottom = margin?.[2] || 0;
  const marginLeft = margin?.[3] || 0;

  const anyMargin = margin?.some((m) => m !== 0);

  const onMarginChange = (margin: Margin): void => {
    setContainerMargin(id, margin);
  };

  const onResetMarginButtonClick = (): void => {
    setContainerMargin(id, [0, 0, 0, 0]);
  };

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">
        <span>Margin</span>

        <TooltipProvider>
          {anyMargin && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="destructive"
                  className="size-5"
                  onClick={onResetMarginButtonClick}
                >
                  <RotateCcw className="size-3" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Reset margin</TooltipContent>
            </Tooltip>
          )}
        </TooltipProvider>
      </p>

      <div className="flex flex-row gap-1">
        <div className="flex flex-col gap-3">
          <div className="flex flex-row gap-3">
            <InputWithButtons
              key="margin-top"
              label="Top"
              icon={<PanelTopDashed className="size-4" />}
              value={marginTop}
              onChange={(value) => {
                onMarginChange([value, marginRight, marginBottom, marginLeft]);
              }}
            />

            <InputWithButtons
              key="margin-right"
              label="Right"
              icon={<PanelRightDashed className="size-4" />}
              value={marginRight}
              onChange={(value) => {
                onMarginChange([marginTop, value, marginBottom, marginLeft]);
              }}
            />
          </div>

          <div className="flex flex-row gap-3">
            <InputWithButtons
              key="margin-bottom"
              label="Bottom"
              icon={<PanelBottomDashed className="size-4" />}
              value={marginBottom}
              onChange={(value) => {
                onMarginChange([marginTop, marginRight, value, marginLeft]);
              }}
            />

            <InputWithButtons
              key="margin-left"
              label="Left"
              icon={<PanelLeftDashed className="size-4" />}
              value={marginLeft}
              onChange={(value) => {
                onMarginChange([marginTop, marginRight, marginBottom, value]);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ContainerMarginSettings);
