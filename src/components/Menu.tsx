import { MenuIcon, RotateCcw, Save, Settings2 } from "lucide-react";
import { memo, useState } from "react";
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
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";

const Menu = () => {
  const [resetAll, itemCount] = useAppStore(
    useShallow((state) => [state.resetAll, state.items.length]),
  );

  const [open, setOpen] = useState(false);

  const onAlertDialogOpen = (): void => {
    setOpen(true);
  };

  const onResetAllClick = (): void => {
    resetAll();
  };

  const onExportClick = (): void => {};

  const anyItems = itemCount > 0;

  return (
    <>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              built landing page and reset all settings.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>No, let me think</AlertDialogCancel>
            <AlertDialogAction onClick={onResetAllClick}>
              Yes, confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon">
            <MenuIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel className="flex items-center justify-between gap-2 font-semibold">
            <span>Settings</span>
            <Settings2 size={16} />
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={onAlertDialogOpen}
            disabled={!anyItems}
            className="flex items-center justify-between gap-2 hover:cursor-pointer"
          >
            <span>Reset all</span>
            <RotateCcw size={16} />
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={onExportClick}
            disabled={!anyItems}
            className="flex items-center justify-between gap-2 hover:cursor-pointer"
          >
            <span>Export</span>
            <Save size={16} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default memo(Menu);
