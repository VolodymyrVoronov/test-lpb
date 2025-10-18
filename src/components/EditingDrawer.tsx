import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

const EditingDrawer = () => {
  const [itemToEdit, openEditingDrawer] = useAppStore(
    useShallow((state) => [state.itemToEdit, state.openEditingDrawer]),
  );

  return (
    <Drawer open={openEditingDrawer} direction="right">
      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-xl">
        <DrawerHeader>
          <DrawerTitle>Are you absolutely sure?</DrawerTitle>
          <DrawerDescription>This action cannot be undone.</DrawerDescription>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-4">{itemToEdit?.type}</div>
      </DrawerContent>
    </Drawer>
  );
};

export default memo(EditingDrawer);
