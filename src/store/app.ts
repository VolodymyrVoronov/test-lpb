import { produce } from "immer";
import { temporal } from "zundo";
import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import { LOCAL_STORAGE_KEY, STORAGE_HISTORY_LIMIT } from "@/constants";

export interface IAppStore {}

export interface IAppActions {}

export const useAppStore = create(
  persist(
    devtools(temporal(immer<IAppStore & IAppActions>((set, get) => ({}))), {
      limit: STORAGE_HISTORY_LIMIT,
    }),
    {
      name: LOCAL_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
