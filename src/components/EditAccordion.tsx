import { useShallow } from "zustand/react/shallow";
import { memo } from "react";

import { useAppStore } from "@/store/app";

import SaveCancelButtons from "./SaveCancelButtons";

const EditAccordion = () => {
  const [itemToEdit, closeEditingDrawer] = useAppStore(
    useShallow((state) => [state.itemToEdit, state.closeEditingDrawer]),
  );

  const onCancelButtonClick = (): void => {
    closeEditingDrawer();
  };

  const onSaveButtonClick = (): void => {
    console.log("Save changes for", itemToEdit);
  };

  return (
    <>
      <div className="flex flex-1 flex-col overflow-y-auto px-4">
        EditAccordion
      </div>

      <SaveCancelButtons
        onCloseButtonClick={onCancelButtonClick}
        onSaveButtonClick={onSaveButtonClick}
      />
    </>
  );
};

export default memo(EditAccordion);
