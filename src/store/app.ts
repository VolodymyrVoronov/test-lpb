import { produce } from "immer";
import { temporal } from "zundo";
import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import { LOCAL_STORAGE_KEY, STORAGE_HISTORY_LIMIT } from "@/constants";
import type { Device } from "@/types";

export interface IAppStore {
  device: Device;
}

export interface IAppActions {
  setDevice: (device: Device) => void;
}

export const useAppStore = create(
  persist(
    devtools(
      temporal(
        immer<IAppStore & IAppActions>((set) => ({
          device: "desktop",

          setDevice: (device) =>
            set(
              produce((state) => {
                state.device = device;
              }),
            ),
        })),
        {
          partialize: (state) => {
            const { setDevice } = state;

            return {
              setDevice,
            };
          },
        },
      ),

      {
        limit: STORAGE_HISTORY_LIMIT,
      },
    ),
    {
      name: LOCAL_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
