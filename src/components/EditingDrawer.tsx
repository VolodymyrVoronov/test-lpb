import { lazy, memo, Suspense } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import Spinner from "./Spinner";

const EditAccordion = lazy(() => import("./EditAccordion"));
const EditAvatar = lazy(() => import("./EditAvatar"));
const EditBadge = lazy(() => import("./EditBadge"));
const EditCard = lazy(() => import("./EditCard"));

const EditingDrawer = () => {
  const [itemToEdit, openEditingDrawer] = useAppStore(
    useShallow((state) => [state.itemToEdit, state.openEditingDrawer]),
  );

  return (
    <Drawer open={openEditingDrawer} direction="right" handleOnly>
      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-xl">
        <DrawerHeader>
          <DrawerTitle>
            <span>Here you can edit</span>
            <span className="text-primary underline"> {itemToEdit?.type} </span>
            <span>component</span>
          </DrawerTitle>
          <DrawerDescription>
            After editing, save the changes, or just cancel, if you don't want
            to.
          </DrawerDescription>
        </DrawerHeader>

        <Suspense
          fallback={
            <Spinner wrapperClassName="h-screen flex items-center justify-center" />
          }
        >
          {itemToEdit?.type === "collapse" && <EditAccordion />}
          {itemToEdit?.type === "avatar" && <EditAvatar />}
          {itemToEdit?.type === "badge" && <EditBadge />}
          {itemToEdit?.type === "card" && <EditCard />}
        </Suspense>
      </DrawerContent>
    </Drawer>
  );
};

export default memo(EditingDrawer);
