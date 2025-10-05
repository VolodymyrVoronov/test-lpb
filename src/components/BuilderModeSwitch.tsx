import { memo, useId } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import { Button } from "./ui/button";
import { Switch } from "./ui/switch";

const BuilderModeSwitch = () => {
  const id = useId();

  const [mode, setMode] = useAppStore(
    useShallow((state) => [state.mode, state.setMode]),
  );

  const toggleSwitch = () => {
    if (mode === "edit") setMode("preview");
    if (mode === "preview") setMode("edit");
  };

  return (
    <div
      className="group inline-flex items-center gap-2"
      data-state={mode === "edit" ? "checked" : "unchecked"}
    >
      <Button
        id={`${id}-edit`}
        className="group-data-[state=unchecked]:text-muted-foreground/70 text-md cursor-pointer text-right font-medium"
        aria-controls={id}
        onClick={() => setMode("edit")}
        size="sm"
        variant="ghost"
      >
        Edit
      </Button>

      <Switch
        id={id}
        checked={mode === "preview"}
        onCheckedChange={toggleSwitch}
        aria-labelledby={`${id}-edit ${id}-preview`}
        aria-label="Destructive Switch"
        className="focus-visible:border-destructive to-destructive/60 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 h-6 w-10 border-none bg-gradient-to-r from-amber-500 data-[state=checked]:from-sky-400 data-[state=checked]:to-indigo-700 [&_span]:size-5 [&_span]:!translate-x-0.25 data-[state=checked]:[&_span]:!translate-x-4.75 data-[state=checked]:[&_span]:rtl:!-translate-x-4.75"
      />

      <Button
        id={`${id}-preview`}
        className="group-data-[state=checked]:text-muted-foreground/70 text-md cursor-pointer text-left font-medium"
        aria-controls={id}
        onClick={() => setMode("preview")}
        size="sm"
        variant="ghost"
      >
        Preview
      </Button>
    </div>
  );
};

export default memo(BuilderModeSwitch);
