import { Laptop2, Maximize, Smartphone, Tablet } from "lucide-react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";
import type { Device } from "@/types";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const DeviceToggle = () => {
  const [device, setDevice] = useAppStore(
    useShallow((state) => [state.device, state.setDevice]),
  );

  const onDeviceClick = (device: Device): void => {
    setDevice(device);
  };

  return (
    <div className="flex gap-2">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={device === "mobile" ? "default" : "outline"}
              onClick={() => onDeviceClick("mobile")}
              size="icon"
            >
              <Smartphone className="h-4 w-4" />
              <span className="sr-only">Mobile</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Mobile</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={device === "tablet" ? "default" : "outline"}
              onClick={() => onDeviceClick("tablet")}
              size="icon"
            >
              <Tablet className="h-4 w-4" />
              <span className="sr-only">Tablet</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Tablet</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={device === "desktop" ? "default" : "outline"}
              onClick={() => onDeviceClick("desktop")}
              size="icon"
            >
              <Laptop2 className="h-4 w-4" />
              <span className="sr-only">Desktop</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Desktop</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={device === "full" ? "default" : "outline"}
              onClick={() => onDeviceClick("full")}
              size="icon"
            >
              <Maximize className="h-4 w-4" />
              <span className="sr-only">Full</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Full</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

export default DeviceToggle;
