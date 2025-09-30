import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

interface IBuilderItemProps {
  id: string;
  content: string;
}

const BuilderItem = ({ id, content }: IBuilderItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const builderItemWrapper = {
    border: "1px solid #ff97cc",
    transform: CSS.Transform.toString(transform),
    transition,
    height: "250px",
  };

  const builderItemDragButton = {
    transform: "translateX(50%) translateY(-50%)",
    top: "50%",
    right: 0,
    cursor: "grab",
    padding: "4px",
    background: "#ff97cc",
    color: "#000000",
  };

  return (
    <div
      ref={setNodeRef}
      style={{ position: "relative", ...builderItemWrapper }}
    >
      {content}

      <button
        ref={setActivatorNodeRef}
        {...listeners}
        {...attributes}
        style={{
          position: "absolute",
          ...builderItemDragButton,
        }}
      >
        <GripVertical size={14} />
      </button>
    </div>
  );
};

export default BuilderItem;
