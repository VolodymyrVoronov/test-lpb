import { produce } from "immer";
import { temporal } from "zundo";
import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import { LOCAL_STORAGE_KEY, STORAGE_HISTORY_LIMIT } from "@/constants";
import type { Device } from "@/types";

export interface IAppStore {
  device: Device;
  items: { id: string; content: string }[];
}

export interface IAppActions {
  setDevice: (device: Device) => void;
  setItems: (items: { id: string; content: string }[]) => void;
}

export const useAppStore = create(
  persist(
    devtools(
      temporal(
        immer<IAppStore & IAppActions>((set) => ({
          device: "desktop",
          items: [
            { id: "item-1", content: "Item 1" },
            { id: "item-2", content: "Item 2" },
            { id: "item-3", content: "Item 3" },
          ],

          setDevice: (device) =>
            set(
              produce((state) => {
                state.device = device;
              }),
            ),

          setItems: (items) =>
            set(
              produce((state) => {
                state.items = items;
              }),
            ),
        })),
        {
          partialize: (state) => {
            const { items, setDevice, setItems } = state;

            return {
              items,
              setDevice,
              setItems,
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
