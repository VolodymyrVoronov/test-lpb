import { memo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { deepEqual } from "@/helpers";
import { useAppStore } from "@/store/app";
import { type IBuilderItemAvatar } from "@/types";

import {
  AVATAR_MASKS,
  AVATAR_RADIUSES,
  AVATAR_RING_COLORS,
  AVATAR_SIZES,
  DEFAULT_AVATAR_IMAGE,
} from "@/constants";
import { cn } from "@/lib/utils";

import ImageUploader from "./ImageUploader";
import SaveCancelButtons from "./SaveCancelButtons";
import { Button } from "./ui/button";
import { Label } from "./ui/label";

const EditAvatar = () => {
  const [itemToEdit, closeEditingDrawer, updateAvatarContent] = useAppStore(
    useShallow((state) => [
      state.itemToEdit,
      state.closeEditingDrawer,
      state.updateAvatarContent,
    ]),
  );

  const isAvatarItem = itemToEdit?.type === "avatar";

  const [contentToEdit, setContentToEdit] = useState<
    IBuilderItemAvatar["content"]
  >(() => {
    return isAvatarItem ? itemToEdit?.content : [];
  });

  const onCancelButtonClick = (): void => {
    closeEditingDrawer();
  };

  const onSaveButtonClick = (): void => {
    if (isAvatarItem) {
      updateAvatarContent(itemToEdit.id, contentToEdit);
      closeEditingDrawer();
    }
  };

  const onRoundedButtonClick = (
    round: IBuilderItemAvatar["content"][number]["rounded"],
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, rounded: round };
        } else {
          return item;
        }
      });
    });
  };

  const onSizeButtonClick = (
    size: IBuilderItemAvatar["content"][number]["size"],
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

  const onTogglePresenceIndicatorButtonClick = (id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            hasPresenceIndicator: !item.hasPresenceIndicator,
          };
        } else {
          return item;
        }
      });
    });
  };

  const onToggleRingButtonClick = (id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, hasRing: !item.hasRing };
        } else {
          return item;
        }
      });
    });
  };

  const onRingColorButtonClick = (
    color: IBuilderItemAvatar["content"][number]["ringColor"],
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, ringColor: color };
        } else {
          return item;
        }
      });
    });
  };

  const onMaskButtonClick = (
    mask: IBuilderItemAvatar["content"][number]["mask"],
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, mask: mask };
        } else {
          return item;
        }
      });
    });
  };

  const onImageUpload = (id: string, imageData: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, image: imageData };
        } else {
          return item;
        }
      });
    });
  };

  const onImageRemove = (id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, image: DEFAULT_AVATAR_IMAGE };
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
          const {
            id,
            image,
            hasPresenceIndicator,
            hasRing,
            ringColor,
            size,
            mask,
            rounded,
          } = item;

          return (
            <div key={item.id} className="bg-muted/30 flex flex-col gap-4 p-2">
              <div className="flex flex-row items-center justify-center">
                <div
                  key={item.id}
                  className={cn(
                    "avatar",
                    hasPresenceIndicator ? "avatar-online" : "",
                  )}
                >
                  <div
                    className={cn(
                      getRoundedClass(rounded),
                      hasRing
                        ? "ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2"
                        : "",
                      ringColor && hasRing && ringColor,
                      size === "xs" && "w-8",
                      size === "sm" && "w-12",
                      size === "md" && "w-16",
                      size === "lg" && "w-24",
                      size === "xl" && "w-32",
                      mask ? `mask ${mask}` : "",
                    )}
                  >
                    <img src={image} />
                  </div>
                </div>
              </div>

              {!hasRing && !mask && (
                <div className="flex flex-col gap-1">
                  <Label>Rounded</Label>

                  <div className="flex w-full flex-row gap-1">
                    {AVATAR_RADIUSES.map((round) => (
                      <Button
                        key={round}
                        variant={rounded === round ? "default" : "outline"}
                        onClick={() => onRoundedButtonClick(round, item.id)}
                        className="flex-1"
                        size="sm"
                      >
                        {round}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <Label>Size</Label>

                <div className="flex w-full flex-row gap-1">
                  {AVATAR_SIZES.map((sz) => (
                    <Button
                      key={sz}
                      variant={size === sz ? "default" : "outline"}
                      onClick={() => onSizeButtonClick(sz, item.id)}
                      className="flex-1"
                      size="sm"
                    >
                      {sz}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Label>Indicator</Label>

                <div className="flex w-full flex-row gap-1">
                  <Button
                    variant={hasPresenceIndicator ? "default" : "outline"}
                    onClick={() =>
                      onTogglePresenceIndicatorButtonClick(item.id)
                    }
                    className="flex-1"
                    size="sm"
                  >
                    {hasPresenceIndicator ? "On" : "Off"}
                    {hasPresenceIndicator ? <span>🟢</span> : <span>⚪️</span>}
                  </Button>
                </div>
              </div>

              {!mask && (
                <div className="flex flex-col gap-1">
                  <Label>Ring</Label>

                  <div className="flex w-full flex-row gap-1">
                    <Button
                      variant={hasRing ? "default" : "outline"}
                      onClick={() => onToggleRingButtonClick(item.id)}
                      className="flex-1"
                      size="sm"
                    >
                      {hasRing ? "On" : "Off"}
                    </Button>
                  </div>
                </div>
              )}

              {hasRing && (
                <div className="flex flex-col gap-1">
                  <Label>Ring Color</Label>

                  <div className="flex w-full flex-row flex-wrap gap-1">
                    {AVATAR_RING_COLORS.map((color) => {
                      const ringColorString = color
                        .replace("ring-", "")
                        .replace("-500", "");

                      return (
                        <Button
                          key={color}
                          variant={ringColor === color ? "default" : "outline"}
                          onClick={() => onRingColorButtonClick(color, item.id)}
                          size="sm"
                          className="flex-1"
                        >
                          {ringColorString}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!hasRing && (
                <div className="flex flex-col gap-1">
                  <Label>Mask</Label>

                  <div className="flex w-full flex-row flex-wrap gap-1">
                    {AVATAR_MASKS.map((mask) => (
                      <Button
                        key={mask}
                        variant={mask === item.mask ? "default" : "outline"}
                        onClick={() => onMaskButtonClick(mask, item.id)}
                        size="sm"
                        className="flex-1"
                      >
                        <span
                          className={cn("mask flex h-6 w-6 bg-black", mask)}
                        />
                        {mask.replace("mask-", "")}
                      </Button>
                    ))}

                    <Button
                      variant={!mask ? "default" : "outline"}
                      onClick={() => onMaskButtonClick(undefined, item.id)}
                      size="sm"
                      className="flex-1"
                    >
                      None
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex w-fit flex-col gap-1">
                <Label>Image</Label>

                <div className="flex flex-col gap-2">
                  <ImageUploader
                    id={id}
                    image={image}
                    onUpload={onImageUpload}
                    onDelete={onImageRemove}
                  />
                </div>
              </div>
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

const getRoundedClass = (
  rounded: IBuilderItemAvatar["content"][number]["rounded"],
) => {
  if (!rounded) return "rounded-none";

  const roundedMap = {
    none: "rounded-none",
    xs: "rounded-xs",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
    full: "rounded-full",
  };

  return roundedMap[rounded];
};

export default memo(EditAvatar);
