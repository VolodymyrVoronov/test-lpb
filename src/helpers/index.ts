import type { Device } from "@/types";

export const calculateContainerWidth = (device?: Device): string => {
  switch (device) {
    case "mobile":
      return "w-[340px]";
    case "tablet":
      return "w-[768px]";
    case "desktop":
      return "w-[1200px]";
    case "full":
      return "w-full";
    default:
      return "w-full";
  }
};

export const getUUID = (): string => crypto.randomUUID();
