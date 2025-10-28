import { IconPickerItem, type IconType } from "@locaop/icon-picker";
import { Smile } from "lucide-react";
import { lazy, memo, Suspense, useState, type ChangeEvent } from "react";
import { useShallow } from "zustand/react/shallow";

import { BADGE_SIZES, BADGE_TYPES } from "@/constants";
import { deepEqual } from "@/helpers";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app";
import type { Badge, IBuilderItemBadge } from "@/types";

import SaveCancelButtons from "./SaveCancelButtons";
import Spinner from "./Spinner";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const IconSelector = lazy(() => import("./IconSelector"));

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

  const onTextInputChange = (
    e: ChangeEvent<HTMLInputElement>,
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

  const onSizeButtonClick = (
    size: IBuilderItemBadge["content"][number]["size"],
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, size: size };
        } else {
          return item;
        }
      });
    });
  };

  const onBadgeTypeButtonClick = (badge: Badge, id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id && badge && item.badge?.includes(badge)) {
          return {
            ...item,
            badge: item.badge.filter((b) => b !== badge),
          };
        } else {
          return {
            ...item,
            badge: item.badge ? [...item.badge, badge] : [badge],
          };
        }
      });
    });
  };

  const onIconPositionButtonClick = (
    iconPosition: IBuilderItemBadge["content"][number]["iconPosition"],
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, iconPosition: iconPosition };
        } else {
          return item;
        }
      });
    });
  };

  const onIconSelect = (icon: IconType | "", id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, icon: icon };
        } else {
          return item;
        }
      });
    });
  };

  const canSave = deepEqual(contentToEdit, itemToEdit?.content);

  return (
    <>
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4">
        {contentToEdit?.map((item) => {
          const { id, text, icon, size, badge, iconPosition } = item;

          return (
            <div key={id} className="bg-muted/30 flex flex-col gap-4 p-2">
              <div className="flex flex-row items-center justify-center">
                <div
                  key={id}
                  className={cn(
                    "badge flex flex-row items-center justify-center gap-2 px-3",
                    size,
                    badge,
                  )}
                >
                  {icon && iconPosition === "start" && (
                    <IconPickerItem icon={icon} size={16} color="inherit" />
                  )}

                  {text && <span>{text}</span>}

                  {icon && iconPosition === "end" && (
                    <IconPickerItem icon={icon} size={16} color="inherit" />
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Label htmlFor={`text-${id}`}>Text</Label>
                <Input
                  id={`text-${id}`}
                  type="text"
                  value={text}
                  onChange={(e) => onTextInputChange(e, id)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <Label>Size</Label>

                <div className="flex w-full flex-row gap-1">
                  {BADGE_SIZES.map((bz) => (
                    <Button
                      key={bz}
                      variant={size === bz ? "default" : "outline"}
                      onClick={() => onSizeButtonClick(bz, id)}
                      className="flex-1"
                      size="sm"
                    >
                      {bz.replace("badge-", " ")}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Label>Type</Label>

                <div className="flex w-full flex-row flex-wrap gap-1">
                  {BADGE_TYPES.map((bt) => (
                    <Button
                      key={bt}
                      variant={badge?.includes(bt) ? "default" : "outline"}
                      onClick={() => onBadgeTypeButtonClick(bt, id)}
                      className="flex-1"
                      size="sm"
                    >
                      {bt.replace("badge-", " ")}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Label>Icon </Label>

                <div className="flex w-full flex-row flex-wrap gap-1">
                  <Suspense
                    fallback={
                      <Spinner wrapperClassName="h-screen flex items-center justify-center" />
                    }
                  >
                    <IconSelector
                      value={icon}
                      onSelect={(value) => {
                        onIconSelect(value, id);
                      }}
                    />
                  </Suspense>
                </div>
              </div>

              {icon && (
                <div className="flex flex-col gap-1">
                  <Label>Icon Position</Label>

                  <div className="flex w-full flex-row flex-wrap gap-1">
                    <Button
                      variant={iconPosition === "start" ? "default" : "outline"}
                      onClick={() => onIconPositionButtonClick("start", id)}
                      className="flex-1"
                      size="sm"
                    >
                      <Smile />
                      Start
                    </Button>
                    <Button
                      variant={iconPosition === "end" ? "default" : "outline"}
                      onClick={() => onIconPositionButtonClick("end", id)}
                      className="flex-1"
                      size="sm"
                    >
                      End <Smile />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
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
