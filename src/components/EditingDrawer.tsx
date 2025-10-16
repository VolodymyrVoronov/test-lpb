import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "./ui/button";

const EditingDrawer = () => {
  const [itemToEdit, openEditingDrawer, closeEditingDrawer] = useAppStore(
    useShallow((state) => [
      state.itemToEdit,
      state.openEditingDrawer,
      state.closeEditingDrawer,
    ]),
  );

  const onCloseDrawerButtonClick = (): void => closeEditingDrawer();

  return (
    <Drawer open={openEditingDrawer} direction="left">
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Are you absolutely sure?</DrawerTitle>
          <DrawerDescription>This action cannot be undone.</DrawerDescription>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-4">{itemToEdit?.type}</div>

        <DrawerFooter>
          <Button>Submit</Button>
          <Button variant="outline" onClick={onCloseDrawerButtonClick}>
            Cancel
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default memo(EditingDrawer);
