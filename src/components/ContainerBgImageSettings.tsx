import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";
import ImageUploader from "./ImageUploader";
import ContainerBgImagePositionButtons from "./ContainerBgImagePositionButtons";

const ContainerBgImageSettings = () => {
  const [selectedItem, setBgImage, setBgImagePosition, deleteBgImage] =
    useAppStore(
      useShallow((state) => [
        state.selectedItem,
        state.setBgImage,
        state.setBgImagePosition,
        state.deleteBgImage,
      ]),
    );

  if (!selectedItem) return null;

  return (
    <div className="flex flex-col gap-1 p-1">
      <p className="flex flex-row items-center gap-1 font-semibold">
        Background Image
      </p>

      <div className="flex flex-col gap-2">
        <ImageUploader
          id={selectedItem.id}
          image={selectedItem.container?.background.image}
          onUpload={setBgImage}
          onDelete={deleteBgImage}
        />

        <div className="flex flex-row gap-5">
          <ContainerBgImagePositionButtons
            id={selectedItem.id}
            selectedPosition={selectedItem.container?.background.position}
            onBgImagePositionChange={setBgImagePosition}
          />

          <div>ASD</div>
        </div>
      </div>
    </div>
  );
};

export default ContainerBgImageSettings;
