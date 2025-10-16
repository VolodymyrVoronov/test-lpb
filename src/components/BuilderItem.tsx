import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  SquareDashedMousePointer,
  SquareMousePointer,
} from "lucide-react";
import { type ReactNode } from "react";

import type { BuilderMode, IBuilderItem } from "@/types";

interface IBuilderItemProps {
  id: string;
  container?: IBuilderItem["container"];
  isSelected?: boolean;
  mode?: BuilderMode;

  onClick?: () => void;

  children: ReactNode;
}

const primaryColor = "#ff97cc";
const primaryColorDim = "#ff97cd6e";

const BuilderItem = ({
  id,
  container,
  isSelected,
  mode,

  onClick,

  children,
}: IBuilderItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const isEditing = mode === "edit";

  const builderItemWrapper = {
    border: isSelected && isEditing ? `1px dashed ${primaryColor}` : "",
    transform: CSS.Transform.toString(transform),
    transition,
    display: "flex",
    justifyContent: "center",
  };

  const builderItemButton = {
    padding: "4px",
    background: primaryColor,
    color: "#000000",
  };

  const marginTop = container?.margin[0] || 0;
  const marginRight = container?.margin[1] || 0;
  const marginBottom = container?.margin[2] || 0;
  const marginLeft = container?.margin[3] || 0;

  const paddingTop = container?.padding[0] || 0;
  const paddingRight = container?.padding[1] || 0;
  const paddingBottom = container?.padding[2] || 0;
  const paddingLeft = container?.padding[3] || 0;

  const bgSize =
    typeof container?.background?.size === "number"
      ? `${container?.background?.size}%`
      : container?.background?.size;

  const stateBgColor = container?.background?.color;
  const itemBgColor = stateBgColor
    ? `rgba(${container?.background?.color}, ${container?.background?.opacity})`
    : "";

  const hasBgImage = container?.background?.image
    ? `url(${container?.background?.image})`
    : "";

  return (
    <div
      ref={setNodeRef}
      id="builder-item"
      style={{ position: "relative", ...builderItemWrapper }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: `${container?.contentAlignment}`,
          width: "100%",
          maxWidth: container?.maxWidth ? `${container.maxWidth}px` : "100%",
          marginTop: `${marginTop}px`,
          marginRight: `${marginRight}px`,
          marginBottom: `${marginBottom}px`,
          marginLeft: `${marginLeft}px`,
          paddingTop: `${paddingTop}px`,
          paddingRight: `${paddingRight}px`,
          paddingBottom: `${paddingBottom}px`,
          paddingLeft: `${paddingLeft}px`,
          backgroundImage: hasBgImage,
          backgroundPosition: container?.background?.position,
          backgroundSize: bgSize,
          backgroundRepeat: "no-repeat",
          backgroundColor: itemBgColor,
          filter: isDragging ? "blur(4px)" : "",
        }}
      >
        {children}
      </div>

      <div
        id="builder-item-buttons"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          display: "flex",
          gap: 4,
        }}
      >
        {isEditing && (
          <button
            style={{
              cursor: "pointer",
              ...builderItemButton,
              background: isSelected ? primaryColor : primaryColorDim,
            }}
            onClick={onClick}
          >
            {isSelected ? (
              <SquareMousePointer size={14} />
            ) : (
              <SquareDashedMousePointer size={14} />
            )}
          </button>
        )}

        <button
          ref={setActivatorNodeRef}
          {...listeners}
          {...attributes}
          style={{
            cursor: isDragging ? "grabbing" : "grab",
            ...builderItemButton,
          }}
        >
          <GripVertical size={14} />
        </button>
      </div>
    </div>
  );
};

export default BuilderItem;
