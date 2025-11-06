import { CircleXIcon } from "lucide-react";
import { memo, useState, type ChangeEvent } from "react";
import { useShallow } from "zustand/react/shallow";

import { CARD_SIZES } from "@/constants";
import { deepEqual, hexToRgbObject } from "@/helpers";
import { useAppStore } from "@/store/app";
import { type IBuilderItemCard } from "@/types";

import ColorPicker from "./ColorPicker";
import ImageUploader from "./ImageUploader";
import SaveCancelButtons from "./SaveCancelButtons";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Textarea } from "./ui/textarea";

const EditCard = () => {
  const [itemToEdit, closeEditingDrawer, updateCardContent] = useAppStore(
    useShallow((state) => [
      state.itemToEdit,
      state.closeEditingDrawer,
      state.updateCardContent,
    ]),
  );

  const isCardItem = itemToEdit?.type === "card";

  const [contentToEdit, setContentToEdit] = useState<
    IBuilderItemCard["content"]
  >(() => {
    return isCardItem ? itemToEdit?.content : [];
  });

  const onCancelButtonClick = (): void => {
    closeEditingDrawer();
  };

  const onSaveButtonClick = (): void => {
    if (isCardItem) {
      updateCardContent(itemToEdit.id, contentToEdit);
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
          return { ...item, image: undefined };
        } else {
          return item;
        }
      });
    });
  };

  const onRevertButtonToggle = (id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, revert: !item.revert };
        } else {
          return item;
        }
      });
    });
  };

  const onSizeButtonClick = (
    size: IBuilderItemCard["content"][number]["size"],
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

  const onLinkTextInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            link: {
              ...(item.link as { text: string; href: string }),
              text: e.target.value,
            },
          };
        } else {
          return item;
        }
      });
    });
  };

  const onLinkTextRemove = (id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            link: {
              ...(item.link as { text: string; href: string }),
              text: "",
            },
          };
        } else {
          return item;
        }
      });
    });
  };

  const onLinkHrefRemove = (id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            link: {
              ...(item.link as { text: string; href: string }),
              href: "",
            },
          };
        } else {
          return item;
        }
      });
    });
  };

  const onLinkHrefInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    id: string,
  ): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            link: {
              ...(item.link as { text: string; href: string }),
              href: e.target.value,
            },
          };
        } else {
          return item;
        }
      });
    });
  };

  const onTextColorChange = (color: string, id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, textColor: color };
        } else {
          return item;
        }
      });
    });
  };

  const onBackgroundColorChange = (color: string, id: string): void => {
    setContentToEdit((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, backgroundColor: color };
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
        {contentToEdit.map((item) => {
          const {
            id,
            title,
            text,
            image,
            revert,
            size,
            link,
            textColor,
            backgroundColor,
          } = item;

          return (
            <div key={id} className="bg-muted/30 flex flex-col gap-4 p-2">
              <div className="flex flex-col gap-1">
                <Label htmlFor={`card-title-${id}`}>Title</Label>
                <Input
                  id={`card-title-${id}`}
                  type="text"
                  value={title}
                  onChange={(e) => onTitleInputChange(e, id)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <Label htmlFor={`card-text-${id}`}>Text</Label>
                <Textarea
                  id={`card-text-${id}`}
                  value={text}
                  onChange={(e) => onTextareaChange(e, id)}
                />
              </div>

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

              {image ? (
                <div className="flex flex-col gap-2">
                  <div className="flex flex-row gap-2">
                    <Label>Revert</Label>

                    <div
                      className="group inline-flex items-center gap-2"
                      data-state={revert ? "checked" : "unchecked"}
                    >
                      <span
                        id={`${id}-no`}
                        className="group-data-[state=unchecked]:text-muted-foreground/70 cursor-pointer text-left text-sm font-medium"
                        aria-controls={id}
                        onClick={() => onRevertButtonToggle(id)}
                      >
                        No
                      </span>
                      <Switch
                        id={id}
                        checked={revert}
                        onCheckedChange={() => onRevertButtonToggle(id)}
                        aria-labelledby={`${id}-yes ${id}-no`}
                        className="cursor-pointer"
                      />

                      <span
                        id={`${id}-yes`}
                        className="group-data-[state=checked]:text-muted-foreground/70 cursor-pointer text-right text-sm font-medium"
                        aria-controls={id}
                        onClick={() => onRevertButtonToggle(id)}
                      >
                        Yes
                      </span>
                    </div>
                  </div>

                  <span className="text-muted-foreground text-xs">
                    If <strong>No</strong>, the image will be displayed on the
                    top. If <strong>Yes</strong>, the image will be displayed on
                    the bottom.
                  </span>
                </div>
              ) : null}

              <div className="flex flex-col gap-1">
                <Label>Size</Label>

                <div className="flex w-full flex-row gap-1">
                  {CARD_SIZES.map((cz) => (
                    <Button
                      key={cz}
                      variant={size === cz ? "default" : "outline"}
                      onClick={() => onSizeButtonClick(cz, id)}
                      className="flex-1"
                      size="sm"
                    >
                      {cz.replace("card-", " ")}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Label htmlFor={`card-link-text-${id}`}>Link Text</Label>
                <div className="relative">
                  <Input
                    id={`card-link-text-${id}`}
                    type="text"
                    placeholder="Shade UI"
                    value={link?.text}
                    onChange={(e) => onLinkTextInputChange(e, id)}
                    className="pr-9"
                  />

                  {link?.text && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onLinkTextRemove(id)}
                      className="text-muted-foreground focus-visible:ring-ring/50 absolute inset-y-0 right-0 rounded-l-none hover:bg-transparent"
                    >
                      <CircleXIcon />
                      <span className="sr-only">Clear input</span>
                    </Button>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <Label htmlFor={`card-href-${id}`}>Link Href</Label>
                <div className="relative">
                  <Input
                    id={`card-href-${id}`}
                    type="text"
                    placeholder="https://ui.shadcn.com/"
                    value={link?.href}
                    onChange={(e) => onLinkHrefInputChange(e, id)}
                    className="pr-9"
                  />

                  {link?.href && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onLinkHrefRemove(id)}
                      className="text-muted-foreground focus-visible:ring-ring/50 absolute inset-y-0 right-0 rounded-l-none hover:bg-transparent"
                    >
                      <CircleXIcon />
                      <span className="sr-only">Clear input</span>
                    </Button>
                  )}
                </div>
              </div>

              <ColorPicker
                key={`text-color-${id}`}
                title="Text Color"
                color={textColor || ""}
                onColorApplied={(color) => onTextColorChange(color, id)}
                onColorReset={() =>
                  onTextColorChange(hexToRgbObject("#000000"), id)
                }
              />

              <ColorPicker
                key={`bg-color-${id}`}
                title="Background Color"
                color={backgroundColor || ""}
                onColorApplied={(color) => onBackgroundColorChange(color, id)}
                onColorReset={() =>
                  onBackgroundColorChange(hexToRgbObject("#ffffff"), id)
                }
              />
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

export default memo(EditCard);
