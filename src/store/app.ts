import { produce } from "immer";
import { temporal } from "zundo";
import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import { LOCAL_STORAGE_KEY, STORAGE_HISTORY_LIMIT } from "@/constants";
import type { Device, IBuilderItem } from "@/types";

export interface IAppStore {
  device: Device;
  items: IBuilderItem[];
  selectedItem: IBuilderItem | null;
}

export interface IAppActions {
  setDevice: (device: Device) => void;
  setItems: (items: IBuilderItem[]) => void;
  addBuilderItem: (item: IBuilderItem) => void;
  selectItem: (id: string) => void;
}

export const useAppStore = create(
  persist(
    devtools(
      temporal(
        immer<IAppStore & IAppActions>((set, get) => ({
          device: "desktop",
          items: [],
          selectedItem: null,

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

          addBuilderItem: (item) =>
            set(
              produce((state) => {
                state.items.push(item);
              }),
            ),

          selectItem: (id) => {
            const { items, selectedItem } = get();

            const item = items.find((i) => i.id === id);

            if (id === selectedItem?.id) {
              set(
                produce((state) => {
                  state.selectedItem = null;
                }),
              );
            }

            if (item && item.id !== selectedItem?.id) {
              set(
                produce((state) => {
                  state.selectedItem = item;
                }),
              );
            }
          },
        })),
        {
          partialize: (state) => {
            const {
              items,
              selectedItem,
              setDevice,
              setItems,
              addBuilderItem,
              selectItem,
            } = state;

            return {
              items,
              selectedItem,
              setDevice,
              setItems,
              addBuilderItem,
              selectItem,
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
