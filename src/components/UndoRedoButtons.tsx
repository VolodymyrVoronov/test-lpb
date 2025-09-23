import { Redo2, Undo2 } from "lucide-react";

import { useAppStore } from "@/store/app";

import { Button } from "./ui/button";

const UndoRedoButtons = () => {
  const { undo, redo } = useAppStore.temporal.getState();

  const onUndoButtonClick = (): void => {
    undo();
  };

  const onRedoButtonClick = (): void => {
    redo();
  };

  return (
    <div className="flex gap-2">
      <Button size="icon" onClick={onUndoButtonClick}>
        <Undo2 className="h-4 w-4" />
        <span className="sr-only">Undo</span>
      </Button>

      <Button size="icon" onClick={onRedoButtonClick}>
        <Redo2 className="h-4 w-4" />
        <span className="sr-only">Redo</span>
      </Button>
    </div>
  );
};

export default UndoRedoButtons;
