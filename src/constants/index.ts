import type { IBuilderItemContainer } from "@/types";

export const PATHS = Object.freeze({
  START: "/",
  CONSTRUCTOR: "constructor",
  NOT_FOUND: "*",
});

export const ROUTES = Object.freeze({
  START: PATHS.START,
  CONSTRUCTOR: PATHS.CONSTRUCTOR,
});

const APP_VERSION = "1-0-0";

export const LOCAL_STORAGE_KEY = `app-store-landing-page-builder-${APP_VERSION}`;
export const STORAGE_HISTORY_LIMIT = 100;

export const DEFAULT_CONTAINER: IBuilderItemContainer = {
  type: "container",
  contentAlignment: "center",
  margin: [0, 0, 0, 0],
  padding: [0, 0, 0, 0],
  background: {
    color: "transparent",
    opacity: 1,
    image: "",
    position: "center",
    size: "auto",
  } as IBuilderItemContainer["background"],
  maxWidth: 1200,
};

export const AVATAR_RADIUSES = [
  "none",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "full",
] as const;

export const AVATAR_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

export const AVATAR_RING_COLORS = [
  "ring-red-500",
  "ring-green-500",
  "ring-blue-500",
  "ring-orange-500",
  "ring-yellow-500",
  "ring-pink-500",
  "ring-purple-500",
  "ring-indigo-500",
  "ring-cyan-500",
  "ring-teal-500",
  "ring-lime-500",
  "ring-amber-500",
  "ring-rose-500",
  "ring-fuchsia-500",
  "ring-violet-500",
  "ring-sky-500",
  "ring-emerald-500",
  "ring-slate-500",
  "ring-gray-500",
  "ring-zinc-500",
  "ring-neutral-500",
  "ring-stone-500",
  "ring-primary",
  "ring-secondary",
  "ring-accent",
  "ring-transparent",
] as const;

export const AVATAR_MASKS = [
  "mask-squircle",
  "mask-heart",
  "mask-hexagon",
  "mask-hexagon-2",
  "mask-decagon",
  "mask-pentagon",
  "mask-diamond",
  "mask-square",
  "mask-circle",
  "mask-star",
  "mask-star-2",
  "mask-triangle",
  "mask-triangle-2",
  "mask-triangle-3",
  "mask-triangle-4",
] as const;

export const DEFAULT_AVATAR_IMAGE =
  "data:image/webp;base64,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";

export const BADGE_SIZES = [
  "badge-xs",
  "badge-sm",
  "badge-md",
  "badge-lg",
  "badge-xl",
] as const;

export const BADGE_TYPES = [
  "badge-outline",
  "badge-dash",
  "badge-soft",
  "badge-ghost",
  "badge-neutral",
  "badge-primary",
  "badge-secondary",
  "badge-accent",
  "badge-info",
  "badge-success",
  "badge-warning",
  "badge-error",
] as const;
