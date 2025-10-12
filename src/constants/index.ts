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
