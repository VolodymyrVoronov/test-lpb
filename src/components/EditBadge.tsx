import { memo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { deepEqual } from "@/helpers";
import { useAppStore } from "@/store/app";
import type { IBuilderItemBadge } from "@/types";

import SaveCancelButtons from "./SaveCancelButtons";

const EditBadge = () => {
  const [itemToEdit, closeEditingDrawer, updateBadgeContent] = useAppStore(
    useShallow((state) => [
      state.itemToEdit,
      state.closeEditingDrawer,
      state.updateBadgeContent,
    ]),
  );

  const isBadgeItem = itemToEdit?.type === "badge";

  const [contentToEdit, setContentToEdit] = useState<
    IBuilderItemBadge["content"]
  >(() => {
    return isBadgeItem ? itemToEdit?.content : [];
  });

  const onCancelButtonClick = (): void => {
    closeEditingDrawer();
  };

  const onSaveButtonClick = (): void => {
    if (isBadgeItem) {
      updateBadgeContent(itemToEdit.id, contentToEdit);
      closeEditingDrawer();
    }
  };

  const canSave = deepEqual(contentToEdit, itemToEdit?.content);

  return (
    <>
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4">
        Edit Badge
      </div>

      <SaveCancelButtons
        propsSaveButton={{
          disabled: canSave,
        }}
        onCloseButtonClick={onCancelButtonClick}
        onSaveButtonClick={onSaveButtonClick}
      />
    </>
  );
};

export default memo(EditBadge);
