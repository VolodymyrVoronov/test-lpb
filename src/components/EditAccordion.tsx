import { FilePlus, Trash2 } from "lucide-react";
import { memo, useEffect, useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { useShallow } from "zustand/react/shallow";

import { deepEqual, getUUID } from "@/helpers";
import { useAppStore } from "@/store/app";
import type { IBuilderItemCollapse } from "@/types";

import SaveCancelButtons from "./SaveCancelButtons";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

const EditAccordion = () => {
  const [itemToEdit, closeEditingDrawer, updateCollapseContent] = useAppStore(
    useShallow((state) => [
      state.itemToEdit,
      state.closeEditingDrawer,
      state.updateCollapseContent,
    ]),
  );

  const isCollapseItem = itemToEdit?.type === "collapse";

  const [contentToEdit, setContentToEdit] = useState<
    IBuilderItemCollapse["content"]
  >(() => {
    return isCollapseItem ? itemToEdit?.content : [];
  });

  const onCancelButtonClick = (): void => {
    closeEditingDrawer();
  };

  const onSaveButtonClick = (): void => {
    if (isCollapseItem) {
      updateCollapseContent(itemToEdit.id, contentToEdit);
      closeEditingDrawer();
    }
  };

  const onTitleInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, title: e.target.value };
        } else {
          return item;
        }
      });
    });
  };

  const onTextareaChange = (
    e: ChangeEvent<HTMLTextAreaElement>,
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, text: e.target.value };
        } else {
          return item;
        }
      });
    });
  };

  const onRemoveContentItemButtonClick = (id: string): void => {
    setContentToEdit((prev) => prev.filter((item) => item.id !== id));
  };

  const onAddContentItemButtonClick = (): void => {
    setContentToEdit((prev) => [
      ...prev,
      {
        id: getUUID(),
        title: "Lorem ipsum",
        text: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
      },
    ]);
  };

  const canSave = deepEqual(contentToEdit, itemToEdit?.content);
  const allFieldsAreFilled = contentToEdit.every(
    (item) => item.title && item.text,
  );

  useEffect(() => {
    if (!allFieldsAreFilled) {
      toast.error("Please fill in all fields before saving.", {
        richColors: true,
        position: "bottom-center",
      });
    } else {
      toast.dismiss();
    }
  }, [allFieldsAreFilled]);

  return (
    <>
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4">
        {contentToEdit?.map((item) => {
          return (
            <div key={item.id} className="bg-muted/30 flex flex-col gap-2 p-2">
              <div className="flex flex-col gap-1">
                <Label htmlFor={`title-${item.id}`}>Title</Label>
                <Input
                  id={`title-${item.id}`}
                  type="text"
                  value={item.title}
                  onChange={(e) => onTitleInputChange(e, item.id)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <Label htmlFor={`content-${item.id}`}>Content</Label>
                <Textarea
                  id={`content-${item.id}`}
                  value={item.text}
                  onChange={(e) => onTextareaChange(e, item.id)}
                />
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={() => onRemoveContentItemButtonClick(item.id)}
                  variant="destructive"
                  size="sm"
                >
                  Remove item <Trash2 />
                </Button>
              </div>
            </div>
          );
        })}

        <div className="flex justify-center">
          <Button onClick={onAddContentItemButtonClick} variant="outline">
            Add new item <FilePlus />
          </Button>
        </div>
      </div>

      <SaveCancelButtons
        propsSaveButton={{
          disabled: canSave || !allFieldsAreFilled,
        }}
        onCloseButtonClick={onCancelButtonClick}
        onSaveButtonClick={onSaveButtonClick}
      />
    </>
  );
};

export default memo(EditAccordion);
