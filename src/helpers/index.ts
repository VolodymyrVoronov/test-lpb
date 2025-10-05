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

export const convertToBase64 = (
  file: File,
): Promise<string | ArrayBuffer | null> => {
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();

    fileReader.readAsDataURL(file);

    fileReader.onload = (): void => {
      resolve(fileReader.result);
    };

    fileReader.onerror = (error): void => {
      reject(error);
    };
  });
};

export const hexToRgbObject = (hex: string): string => {
  // Remove the '#' if it exists
  const cleanHex = hex.startsWith("#") ? hex.slice(1) : hex;

  // Ensure it's a 6-digit hex (simple check, does not handle shorthand)
  if (cleanHex.length !== 6) {
    return "";
  }

  // Extract the R, G, and B components (2 characters each)
  const rHex = cleanHex.substring(0, 2);
  const gHex = cleanHex.substring(2, 4);
  const bHex = cleanHex.substring(4, 6);

  // Convert each component from a hexadecimal string (base 16) to an integer (base 10)
  const r = parseInt(rHex, 16);
  const g = parseInt(gHex, 16);
  const b = parseInt(bHex, 16);

  const rgbaString = `${r}, ${g}, ${b}`;

  return rgbaString;
};

export const rgbToHex = (rgb?: string): string => {
  if (!rgb) return "#000000";

  // 1. Extract the R, G, B numbers using a regular expression
  const matches = rgb.match(/\d+/g);

  if (!matches || matches.length < 3) return "#000000"; // Default to black on error

  const [r, g, b] = matches.map(Number);

  // 2. Convert each number to a two-digit hexadecimal string
  const toHex = (c: number) => {
    const hex = c.toString(16);
    // Pad with a leading zero if the hex string is only one character
    return hex.length === 1 ? "0" + hex : hex;
  };

  // 3. Combine and prefix with '#'
  return "#" + toHex(r) + toHex(g) + toHex(b);
};
