import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  SquareDashedMousePointer,
  SquareMousePointer,
} from "lucide-react";
import { type ReactNode } from "react";

import type { IBuilderItem } from "@/types";

interface IBuilderItemProps {
  id: string;
  container?: IBuilderItem["container"];
  isSelected?: boolean;

  onClick?: () => void;

  children: ReactNode;
}

const primaryColor = "#ff97cc";
const primaryColorDim = "#ff97cd6e";

const BuilderItem = ({
  id,
  container,
  isSelected,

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

  const builderItemWrapper = {
    outline: isSelected ? `1px dashed ${primaryColor}` : "",
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const builderItemButton = {
    padding: "4px",
    background: primaryColor,
    color: "#000000",
  };

  const marginTop = container?.margin[0];
  const marginBottom = container?.margin[1];
  const marginLeft = container?.margin[2];
  const marginRight = container?.margin[3];

  const paddingTop = container?.padding[0];
  const paddingBottom = container?.padding[1];
  const paddingLeft = container?.padding[2];
  const paddingRight = container?.padding[3];

  return (
    <div
      ref={setNodeRef}
      style={{ position: "relative", ...builderItemWrapper }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: `${container?.contentAlignment}`,
          background: "",
          margin: `${marginTop} ${marginRight} ${marginBottom} ${marginLeft}`,
          padding: `${paddingTop} ${paddingRight} ${paddingBottom} ${paddingLeft}`,
        }}
      >
        {children}
      </div>

      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          display: "flex",
          gap: 4,
        }}
      >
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
