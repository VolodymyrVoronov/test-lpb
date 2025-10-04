import { Image, ImageUp, Trash } from "lucide-react";
import { memo, useRef, useState, type ChangeEvent } from "react";
import { toast } from "sonner";

import { convertToBase64 } from "@/helpers";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ImageUploaderProps {
  id: string;
  image?: string;

  onUpload: (id: string, image: string) => void;
  onDelete: (id: string) => void;
}

const ImageUploader = ({
  id,
  image,

  onUpload,
  onDelete,
}: ImageUploaderProps) => {
  const uploadImageRef = useRef<HTMLInputElement>(null);

  const [size, setSize] = useState(0);

  const onImageInputChange = async (
    e: ChangeEvent<HTMLInputElement>,
  ): Promise<void> => {
    const file = e.target?.files?.[0];

    const sizeInMb = (file?.size && file?.size / 1024 / 1024) || 0;

    if (sizeInMb > 2) {
      toast.error("Image size must be less than 2MB", {
        richColors: true,
      });

      setSize(sizeInMb);

      return;
    } else {
      setSize(sizeInMb);
    }

    if (file) {
      const base64 = await convertToBase64(file);

      if (base64) {
        onUpload(id, base64 as string);

        uploadImageRef.current!.value = "";
      }
    }
  };

  const onDeleteImageButtonClick = (): void => {
    setSize(0);
    onDelete(id);

    uploadImageRef.current!.value = "";
  };

  const isImageTooLarge = size > 2;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex w-full items-start justify-between gap-2 align-top">
        <div
          className={cn(
            "border-input relative flex size-58 shrink-0 items-center justify-center overflow-hidden rounded-md border",
            {
              "border-destructive": isImageTooLarge,
            },
          )}
          aria-label={
            image ? "Preview of uploaded image" : "Default user avatar"
          }
        >
          {image ? (
            <img
              className="size-fit object-cover"
              src={image}
              alt="Preview of uploaded image"
            />
          ) : (
            <div aria-hidden="true">
              <Image className="opacity-60" size={16} />
            </div>
          )}
        </div>

        <div className="relative inline-block">
          <input
            ref={uploadImageRef}
            type="file"
            accept="image/*"
            onChange={onImageInputChange}
            className="hidden"
          />

          <div className="flex flex-col gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={isImageTooLarge ? "destructive" : "outline"}
                  size="icon"
                  onClick={() => uploadImageRef.current?.click()}
                >
                  <ImageUp />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  Max size: <b>2MB</b>
                </p>
              </TooltipContent>
            </Tooltip>

            {image && (
              <div className="inline-flex gap-2 text-xs">
                <Button
                  size="icon"
                  variant="destructive"
                  onClick={onDeleteImageButtonClick}
                >
                  <Trash />
                </Button>
              </div>
            )}

            {size > 0 && (
              <div
                className={cn("text-center text-xs font-semibold", {
                  "text-destructive": isImageTooLarge,
                })}
              >
                {size.toFixed(2)} MB
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ImageUploader);
