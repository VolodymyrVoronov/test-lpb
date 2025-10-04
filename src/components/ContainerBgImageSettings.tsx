import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

import ContainerBgImagePositionButtons from "./ContainerBgImagePositionButtons";
import ContainerBgImageSize from "./ContainerBgImageSize";
import ImageUploader from "./ImageUploader";

const ContainerBgImageSettings = () => {
  const [
    id,
    image,
    position,
    size,
    setBgImage,
    setBgImagePosition,
    setBgImageSize,
    deleteBgImage,
  ] = useAppStore(
    useShallow((state) => [
      state.selectedItem?.id,
      state.selectedItem?.container?.background.image,
      state.selectedItem?.container?.background.position,
      state.selectedItem?.container?.background.size,
      state.setBgImage,
      state.setBgImagePosition,
      state.setBgImageSize,
      state.deleteBgImage,
    ]),
  );

  if (!id) return null;

  return (
    <div className="hover:bg-accent/10 flex flex-col gap-1 border-b p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">
        Background Image
      </p>

      <div className="flex flex-col gap-2">
        <ImageUploader
          id={id}
          image={image}
          onUpload={setBgImage}
          onDelete={deleteBgImage}
        />

        {image ? (
          <div className="grid grid-cols-2 gap-2">
            <ContainerBgImagePositionButtons
              id={id}
              selectedPosition={position}
              onBgImagePositionChange={setBgImagePosition}
            />

            <ContainerBgImageSize
              id={id}
              size={size}
              onBgImageSizeChange={setBgImageSize}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default memo(ContainerBgImageSettings);
