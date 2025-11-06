import { produce } from "immer";
import { temporal, type TemporalState } from "zundo";
import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import { LOCAL_STORAGE_KEY, STORAGE_HISTORY_LIMIT } from "@/constants";
import { getUUID } from "@/helpers";
import type {
  BackgroundPosition,
  BackgroundSize,
  BuilderMode,
  ContentAlignment,
  Device,
  IBuilderItem,
  IBuilderItemAvatar,
  IBuilderItemBadge,
  IBuilderItemCard,
  IBuilderItemCollapse,
  IPageSettings,
  Margin,
  Padding,
} from "@/types";

export interface IAppStore {
  mode: BuilderMode;
  device: Device;
  items: IBuilderItem[];
  itemToEdit: IBuilderItem | null;
  openEditingDrawer: boolean;
  selectedItem: IBuilderItem | null;
  htmlToCompile: string;
  exporting: boolean;
  pageSettings: IPageSettings;
}

export interface IAppActions {
  setMode: (mode: BuilderMode) => void;
  setDevice: (device: Device) => void;
  setItems: (items: IBuilderItem[]) => void;
  setItemToEdit: (id: string) => void;
  addBuilderItem: (item: IBuilderItem) => void;
  selectItem: (id: string) => void;
  setContainerAlignment: (id: string, alignment: ContentAlignment) => void;
  setContainerMargin: (id: string, margin: Margin) => void;
  setContainerPadding: (id: string, padding: Padding) => void;
  setContainerMaxWidth: (id: string, maxWidth: number) => void;
  setBgImage: (id: string, image: string) => void;
  setBgImagePosition: (id: string, position: BackgroundPosition) => void;
  setBgImageSize: (id: string, size: BackgroundSize) => void;
  setBgColor: (id: string, color: string) => void;
  setBgColorOpacity: (id: string, opacity: number) => void;
  deleteBgImage: (id: string) => void;
  deleteItem: (id: string) => void;
  duplicateItem: (id: string) => void;
  moveItemUp: (id: string) => void;
  moveItemDown: (id: string) => void;
  resetAll: () => void;
  setHtmlToCompile: (html: string) => void;
  setExporting: (exporting: boolean) => void;
  setPageSpaceBetweenItems: (space: number) => void;
  setPageBackgroundColor: (color: string) => void;
  setPageBackgroundOpacity: (opacity: number) => void;
  closeEditingDrawer: () => void;
  updateCollapseContent: (
    id: string,
    content: IBuilderItemCollapse["content"],
  ) => void;
  updateAvatarContent: (
    id: string,
    content: IBuilderItemAvatar["content"],
  ) => void;
  updateBadgeContent: (
    id: string,
    content: IBuilderItemBadge["content"],
  ) => void;
  updateCardContent: (id: string, content: IBuilderItemCard["content"]) => void;
}

const initialState: IAppStore = {
  mode: "edit",
  device: "desktop",
  items: [],
  itemToEdit: null,
  selectedItem: null,
  openEditingDrawer: false,
  htmlToCompile: "",
  exporting: false,
  pageSettings: {
    spaceBetweenItems: 0,
    background: { color: "#ffffff", opacity: 1 },
  },
};

export const useAppStore = create(
  persist(
    devtools(
      temporal(
        immer<IAppStore & IAppActions>((set, get) => ({
          mode: "edit",
          device: "desktop",
          items: [],
          itemToEdit: null,
          selectedItem: null,
          openEditingDrawer: false,
          htmlToCompile: "",
          exporting: false,
          pageSettings: {
            spaceBetweenItems: 0,
            background: { color: "#ffffff", opacity: 1 },
          },

          setMode: (mode) =>
            set(
              produce((state) => {
                state.mode = mode;
              }),
            ),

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

          setItemToEdit: (id) => {
            const { items } = get();
            const itemToEdit = items.find((i) => i.id === id);

            set(
              produce((state) => {
                state.openEditingDrawer = true;
              }),
            );

            if (itemToEdit && itemToEdit.type === "collapse") {
              const { id, type, content, view, entity } = itemToEdit;

              const newItemToEdit: IBuilderItem = {
                id,
                type,
                content,
                view,
                entity,
              };

              set(
                produce((state) => {
                  state.itemToEdit = newItemToEdit;
                }),
              );
            }

            if (itemToEdit && itemToEdit.type === "avatar") {
              const { id, type, content } = itemToEdit;

              const newItemToEdit: IBuilderItem = { id, type, content };

              set(
                produce((state) => {
                  state.itemToEdit = newItemToEdit;
                }),
              );
            }

            if (itemToEdit && itemToEdit.type === "badge") {
              const { id, type, content } = itemToEdit;

              const newItemToEdit: IBuilderItem = { id, type, content };

              set(
                produce((state) => {
                  state.itemToEdit = newItemToEdit;
                }),
              );
            }

            if (itemToEdit && itemToEdit.type === "card") {
              const { id, type, content } = itemToEdit;

              const newItemToEdit: IBuilderItem = { id, type, content };

              set(
                produce((state) => {
                  state.itemToEdit = newItemToEdit;
                }),
              );
            }

            if (itemToEdit && itemToEdit.type === "carousel") {
              const { id, type, content } = itemToEdit;

              const newItemToEdit: IBuilderItem = { id, type, content };

              set(
                produce((state) => {
                  state.itemToEdit = newItemToEdit;
                }),
              );
            }
          },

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

          setContainerAlignment: (id, alignment) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.contentAlignment = alignment;
                  selectedItem.container.contentAlignment = alignment;
                }
              }),
            ),

          setContainerMargin: (id, margin) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.margin = margin;
                  selectedItem.container.margin = margin;
                }
              }),
            ),

          setContainerPadding: (id, padding) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.padding = padding;
                  selectedItem.container.padding = padding;
                }
              }),
            ),

          setContainerMaxWidth: (id, maxWidth) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.maxWidth = maxWidth;
                  selectedItem.container.maxWidth = maxWidth;
                }
              }),
            ),

          setBgImage: (id, image) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.background.image = image;
                  selectedItem.container.background.image = image;
                }
              }),
            ),

          setBgImagePosition: (id, position) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.background.position = position;
                  selectedItem.container.background.position = position;
                }
              }),
            ),

          setBgImageSize: (id, size) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.background.size = size;
                  selectedItem.container.background.size = size;
                }
              }),
            ),

          setBgColor: (id, color) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.background.color = color;
                  selectedItem.container.background.color = color;
                }
              }),
            ),

          setBgColorOpacity: (id, opacity) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.background.opacity = opacity;
                  selectedItem.container.background.opacity = opacity;
                }
              }),
            ),

          deleteBgImage: (id) =>
            set(
              produce((state: IAppStore) => {
                const { items, selectedItem } = state;
                const item = items.find((i) => i.id === id);

                if (
                  item &&
                  item.container &&
                  selectedItem &&
                  selectedItem.container
                ) {
                  item.container.background.image = "";
                  selectedItem.container.background.image = "";
                  item.container.background.position = "center";
                  selectedItem.container.background.position = "center";
                }
              }),
            ),

          deleteItem: (id) =>
            set(
              produce((state: IAppStore) => {
                state.items = state.items.filter((i) => i.id !== id);
                state.selectedItem = null;
              }),
            ),

          duplicateItem: (id) =>
            set(
              produce((state: IAppStore) => {
                const item = state.items.find((i) => i.id === id);

                if (item) {
                  state.items.push({
                    ...item,
                    id: getUUID(),
                  });
                }
              }),
            ),

          moveItemUp: (id) =>
            set(
              produce((state: IAppStore) => {
                const index = state.items.findIndex((i) => i.id === id);

                if (index > 0) {
                  const item = state.items[index - 1];

                  state.items[index - 1] = state.items[index];
                  state.items[index] = item;
                }
              }),
            ),

          moveItemDown: (id) =>
            set(
              produce((state: IAppStore) => {
                const index = state.items.findIndex((i) => i.id === id);

                if (index >= 0 && index < state.items.length - 1) {
                  const item = state.items[index + 1];

                  state.items[index + 1] = state.items[index];
                  state.items[index] = item;
                }
              }),
            ),

          resetAll: () => set(produce(() => initialState)),

          setHtmlToCompile: (html) => set(() => ({ htmlToCompile: html })),

          setExporting: (exporting) => set(() => ({ exporting })),

          setPageSpaceBetweenItems: (space) =>
            set(
              produce((state: IAppStore) => {
                state.pageSettings.spaceBetweenItems = space;
              }),
            ),

          setPageBackgroundColor: (color) =>
            set(
              produce((state: IAppStore) => {
                state.pageSettings.background.color = color;
              }),
            ),

          setPageBackgroundOpacity: (opacity) =>
            set(
              produce((state: IAppStore) => {
                state.pageSettings.background.opacity = opacity;
              }),
            ),

          closeEditingDrawer: () =>
            set(
              produce((state) => {
                state.itemToEdit = null;
                state.openEditingDrawer = false;
              }),
            ),

          updateCollapseContent: (id, content) =>
            set(
              produce((state: IAppStore) => {
                const { items } = state;
                const item = items.find((i) => i.id === id);

                if (item && item.type === "collapse") {
                  item.content = content;
                }
              }),
            ),

          updateAvatarContent: (id, content) =>
            set(
              produce((state: IAppStore) => {
                const { items } = state;
                const item = items.find((i) => i.id === id);

                if (item && item.type === "avatar") {
                  item.content = content;
                }
              }),
            ),

          updateBadgeContent: (id, content) =>
            set(
              produce((state: IAppStore) => {
                const { items } = state;
                const item = items.find((i) => i.id === id);

                if (item && item.type === "badge") {
                  item.content = content;
                }
              }),
            ),

          updateCardContent: (id, content) =>
            set(
              produce((state: IAppStore) => {
                const { items } = state;
                const item = items.find((i) => i.id === id);

                if (item && item.type === "card") {
                  item.content = content;
                }
              }),
            ),
        })),
        {
          partialize: (state) => {
            const {
              items,
              itemToEdit,
              selectedItem,
              pageSettings,
              setMode,
              setDevice,
              setItems,
              setItemToEdit,
              addBuilderItem,
              selectItem,
              setContainerAlignment,
              setContainerMargin,
              setContainerPadding,
              setContainerMaxWidth,
              setBgImage,
              setBgImagePosition,
              setBgImageSize,
              setBgColor,
              setBgColorOpacity,
              deleteBgImage,
              deleteItem,
              duplicateItem,
              moveItemUp,
              moveItemDown,
              resetAll,
              setHtmlToCompile,
              setExporting,
              setPageSpaceBetweenItems,
              setPageBackgroundColor,
              setPageBackgroundOpacity,
              closeEditingDrawer,
              updateCollapseContent,
              updateAvatarContent,
              updateBadgeContent,
              updateCardContent,
            } = state;

            return {
              items,
              itemToEdit,
              selectedItem,
              pageSettings,
              setMode,
              setDevice,
              setItems,
              setItemToEdit,
              addBuilderItem,
              selectItem,
              setContainerAlignment,
              setContainerMargin,
              setContainerPadding,
              setContainerMaxWidth,
              setBgImage,
              setBgImagePosition,
              setBgImageSize,
              setBgColor,
              setBgColorOpacity,
              deleteBgImage,
              deleteItem,
              duplicateItem,
              moveItemUp,
              moveItemDown,
              resetAll,
              setHtmlToCompile,
              setExporting,
              setPageSpaceBetweenItems,
              setPageBackgroundColor,
              setPageBackgroundOpacity,
              closeEditingDrawer,
              updateCollapseContent,
              updateAvatarContent,
              updateBadgeContent,
              updateCardContent,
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

export type AppStoreState = Partial<ReturnType<typeof useAppStore.getState>>;
export type TemporalAppState = TemporalState<AppStoreState>;
