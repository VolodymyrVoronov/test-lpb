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
            { id: "item-4", content: "Item 4" },
            { id: "item-5", content: "Item 5" },
            { id: "item-6", content: "Item 6" },
            { id: "item-7", content: "Item 7" },
            { id: "item-8", content: "Item 8" },
            { id: "item-9", content: "Item 9" },
            { id: "item-10", content: "Item 10" },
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
