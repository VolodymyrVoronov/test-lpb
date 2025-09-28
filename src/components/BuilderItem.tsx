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

  const style = {
    padding: 12,
    background: "#d1f7c4",
    border: "1px solid #8bc34a",
    borderRadius: 4,
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      {content}

      <button
        ref={setActivatorNodeRef}
        {...listeners}
        {...attributes}
        className="custom-button"
        style={{
          marginLeft: 8,
          cursor: "grab",
          padding: "4px",
          border: "none",
          background: "#8bc34a",
          color: "#fff",
          borderRadius: 4,
        }}
      >
        <GripVertical size={14} />
      </button>
    </div>
  );
};

export default BuilderItem;
