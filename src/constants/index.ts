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
