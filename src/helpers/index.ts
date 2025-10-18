import parse, { domToReact, type DOMNode } from "html-react-parser";
import React from "react";
import reactElementToJSXString from "react-element-to-jsx-string";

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

function cssToJsObject(styleStr: string) {
  const obj: Record<string, string> = {};
  // Split only on semicolons that are NOT inside parentheses
  const rules = styleStr.match(/(?:[^;(]|\([^)]*\))+/g) || [];

  rules.forEach((rule) => {
    const [prop, ...vals] = rule.split(":");
    if (!prop) return;
    const key = prop.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const value = vals.join(":").trim();
    if (value) obj[key] = value;
  });

  return obj;
}

function normalizeAttribs(attribs: Record<string, string> | undefined) {
  const props: Record<string, unknown> = {};
  if (!attribs) return props;

  Object.entries(attribs).forEach(([k, v]) => {
    if (k === "class") props.className = v;
    else if (k === "for") props.htmlFor = v;
    else if (k === "style") props.style = cssToJsObject(v);
    else if (v === "" || v === k) {
      // boolean attribute (e.g. checked, disabled) — treat as true
      props[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = true;
    } else {
      // keep data-* and aria-* as-is
      if (/^(data-|aria-)/.test(k)) props[k] = v;
      else {
        const camel = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        props[camel] = v;
      }
    }
  });

  // small nicety: convert numeric-looking props to numbers? (optional)
  return props;
}

export function htmlToJsxString(html: string) {
  const replaceNode = (node: DOMNode) => {
    if (node.type === "tag") {
      const props = normalizeAttribs(node.attribs);

      // special-case boolean attributes that appear with empty string in HTML
      // e.g. <input checked> or checked=""
      if (node.attribs) {
        ["checked", "disabled", "readonly", "selected"].forEach((name) => {
          if (name in node.attribs && props[name] === undefined)
            props[name] = true;
        });
      }

      const children = domToReact(node.children as DOMNode[], {
        replace: replaceNode,
      });
      return React.createElement(node.name, props, children);
    }
    // other node types (text, comment) -> default handling (return undefined => use default)
    return undefined;
  };

  // parse -> React element or array of elements
  let reactTree = parse(html, { replace: replaceNode });

  // if parse returned multiple top-level nodes, wrap in Fragment
  if (Array.isArray(reactTree)) {
    reactTree = React.createElement(React.Fragment, null, ...reactTree);
  }

  // serialize to JSX string
  const jsxString = reactElementToJSXString(reactTree, {
    showDefaultProps: false,
    showFunctions: false,
    // you can tweak options here (e.g. filter props, sort props)
  });

  // optionally add top-level fragment wrapper if not already
  // react-element-to-jsx-string doesn't output <>...</> for fragments; it outputs <React.Fragment>..</React.Fragment>
  // you can keep it as-is or replace tag to shorthand:
  return jsxString
    .replace(/^<React.Fragment>/, "<>")
    .replace(/<\/React.Fragment>$/, "</>");
}

export function deepEqual<T>(a: T, b: T): boolean {
  if (Object.is(a, b)) return true;

  if (
    typeof a !== "object" ||
    typeof b !== "object" ||
    a === null ||
    b === null
  )
    return false;

  // Arrays
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((val, i) => deepEqual(val, b[i]));
  }

  // Dates
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }

  // RegExps
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.toString() === b.toString();
  }

  // Objects
  const keysA = Object.keys(a) as (keyof T)[];
  const keysB = Object.keys(b) as (keyof T)[];
  if (keysA.length !== keysB.length) return false;

  return keysA.every((key) => deepEqual(a[key], b[key]));
}
