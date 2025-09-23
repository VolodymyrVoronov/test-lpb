import { Laptop2, Smartphone, Tablet } from "lucide-react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";
import type { Device } from "@/types";

import { Button } from "@/components/ui/button";

const DeviceToggle = () => {
  const [device, setDevice] = useAppStore(
    useShallow((state) => [state.device, state.setDevice]),
  );

  const onDeviceClick = (device: Device): void => {
    setDevice(device);
  };

  return (
    <div className="flex gap-2">
      <Button
        variant={device === "desktop" ? "default" : "outline"}
        onClick={() => onDeviceClick("desktop")}
        size="icon"
      >
        <Laptop2 className="h-4 w-4" />
        <span className="sr-only">Desktop</span>
      </Button>

      <Button
        variant={device === "tablet" ? "default" : "outline"}
        onClick={() => onDeviceClick("tablet")}
        size="icon"
      >
        <Tablet className="h-4 w-4" />
        <span className="sr-only">Tablet</span>
      </Button>

      <Button
        variant={device === "mobile" ? "default" : "outline"}
        onClick={() => onDeviceClick("mobile")}
        size="icon"
      >
        <Smartphone className="h-4 w-4" />
        <span className="sr-only">Mobile</span>
      </Button>
    </div>
  );
};

export default DeviceToggle;
