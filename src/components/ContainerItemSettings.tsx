import { Copy, MoveDown, MoveUp, SquarePen, Trash2 } from "lucide-react";
import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "./ui/button";

const ContainerItemSettings = () => {
  const [
    id,
    items,
    duplicateItem,
    moveItemUp,
    moveItemDown,
    deleteItem,
    setItemToEdit,
  ] = useAppStore(
    useShallow((state) => [
      state.selectedItem?.id,
      state.items,
      state.duplicateItem,
      state.moveItemUp,
      state.moveItemDown,
      state.deleteItem,
      state.setItemToEdit,
    ]),
  );

  if (!id) return null;

  const onMoveUpButtonClick = (): void => moveItemUp(id);
  const onMoveDownButtonClick = (): void => moveItemDown(id);
  const onDeleteItemButtonClick = (): void => deleteItem(id);
  const onDuplicateItemButtonClick = (): void => duplicateItem(id);
  const onEditContentButtonClick = (): void => {
    setItemToEdit(id);
  };

  const isButtonUpDisabled = items.findIndex((item) => item.id === id) === 0;
  const isButtonDownDisabled =
    items.findIndex((item) => item.id === id) === items.length - 1;

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">
        Item Settings
      </p>

      <div className="flex w-full flex-row gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              onClick={onMoveUpButtonClick}
              disabled={isButtonUpDisabled}
            >
              <MoveUp />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Move item up</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              onClick={onMoveDownButtonClick}
              disabled={isButtonDownDisabled}
            >
              <MoveDown />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Move item down</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              onClick={onDuplicateItemButtonClick}
            >
              <Copy />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Duplicate selected item</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon"
              variant="edit"
              onClick={onEditContentButtonClick}
            >
              <SquarePen />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Edit content</TooltipContent>
        </Tooltip>

        <TooltipProvider>
          <AlertDialog>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="destructive"
                  asChild
                  className="ml-auto"
                >
                  <AlertDialogTrigger>
                    <Trash2 />
                  </AlertDialogTrigger>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Delete selected item</TooltipContent>
            </Tooltip>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  The component will be deleted.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>No, cancel</AlertDialogCancel>
                <AlertDialogAction onClick={onDeleteItemButtonClick}>
                  Yes, delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default memo(ContainerItemSettings);
