import { useSortable } from "@dnd-kit/sortable";
import {
  GripVertical,
  SquareDashedMousePointer,
  SquareMousePointer,
} from "lucide-react";
import { type ReactNode } from "react";

import { CSS } from "@dnd-kit/utilities";

interface IBuilderItemProps {
  id: string;
  isSelected?: boolean;

  onClick?: () => void;

  children: ReactNode;
}

const primaryColor = "#ff97cc";
const primaryColorDim = "#ff97cd6e";

const BuilderItem = ({
  id,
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
          alignItems: "",
          background: "",
          margin: "",
          padding: "",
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
