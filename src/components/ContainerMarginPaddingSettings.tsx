import {
  PanelBottomDashed,
  PanelLeftDashed,
  PanelRightDashed,
  PanelTopDashed,
  RotateCcw,
} from "lucide-react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";
import type { Margin, Padding } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import InputWithButtons from "./InputWithButtons";
import { Button } from "./ui/button";

interface IContainerMarginPaddingSettingsProps {
  type: "margin" | "padding";
}

const ContainerMarginPaddingSettings = ({
  type,
}: IContainerMarginPaddingSettingsProps) => {
  const [selectedItem, setContainerMargin, setContainerPadding] = useAppStore(
    useShallow((state) => [
      state.selectedItem,
      state.setContainerMargin,
      state.setContainerPadding,
    ]),
  );

  if (!selectedItem) return null;

  const marginTop = selectedItem?.container?.margin[0] || 0;
  const marginRight = selectedItem?.container?.margin[1] || 0;
  const marginBottom = selectedItem?.container?.margin[2] || 0;
  const marginLeft = selectedItem?.container?.margin[3] || 0;

  const paddingTop = selectedItem?.container?.padding[0] || 0;
  const paddingRight = selectedItem?.container?.padding[1] || 0;
  const paddingBottom = selectedItem?.container?.padding[2] || 0;
  const paddingLeft = selectedItem?.container?.padding[3] || 0;

  const anyMargin = selectedItem?.container?.margin.some((m) => m !== 0);
  const anyPadding = selectedItem?.container?.padding.some((p) => p !== 0);

  const onMarginChange = (margin: Margin): void => {
    setContainerMargin(selectedItem?.id, margin);
  };

  const onPaddingChange = (padding: Padding): void => {
    setContainerPadding(selectedItem?.id, padding);
  };

  const onResetMarginButtonClick = (): void => {
    setContainerMargin(selectedItem?.id, [0, 0, 0, 0]);
  };

  const onResetPaddingButtonClick = (): void => {
    setContainerPadding(selectedItem?.id, [0, 0, 0, 0]);
  };

  return (
    <div className="flex flex-col gap-1 p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">
        {type === "margin" ? "Margin" : "Padding"}

        <TooltipProvider>
          {type === "margin"
            ? anyMargin && (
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
              )
            : anyPadding && (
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
        {type === "margin" ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-row gap-3">
              <InputWithButtons
                key="margin-top"
                label="Top"
                icon={<PanelTopDashed className="size-4" />}
                value={marginTop}
                onChange={(value) => {
                  onMarginChange([
                    value,
                    marginRight,
                    marginBottom,
                    marginLeft,
                  ]);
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
        ) : (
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
                  onPaddingChange([
                    paddingTop,
                    paddingRight,
                    value,
                    paddingLeft,
                  ]);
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
        )}
      </div>
    </div>
  );
};

export default ContainerMarginPaddingSettings;
