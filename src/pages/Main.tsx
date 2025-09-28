import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";

import MainLayout from "@/layouts/MainLayout";

import BuilderWrapper from "@/components/BuilderWrapper";
import MainHeader from "@/components/MainHeader";

const initialItems = [
  { id: "item-1", content: "Item 1" },
  { id: "item-2", content: "Item 2" },
  { id: "item-3", content: "Item 3" },
];

const Main = () => {
  const [items, setItems] = useState(initialItems);

  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <MainLayout>
      <MainHeader />
      <div className="bg-green-400">Left</div>

      <BuilderWrapper>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis]}
          onDragEnd={(event) => {
            const { active, over } = event;
            if (!over) return;

            const oldIndex = items.findIndex((i) => i.id === active.id);
            const newIndex = items.findIndex((i) => i.id === over.id);

            if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
              setItems(arrayMove(items, oldIndex, newIndex));
            }
          }}
        >
          <SortableContext
            items={items.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            {items.map((item) => (
              <SortableItem key={item.id} id={item.id} content={item.content} />
            ))}
          </SortableContext>
        </DndContext>
      </BuilderWrapper>

      <div className="bg-yellow-400">Right</div>
      <div className="bg-pink-400">Footer</div>
    </MainLayout>
  );
};

export default Main;

function SortableItem({ id, content }: { id: string; content: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    padding: 12,
    marginBottom: 8,
    background: "#d1f7c4",
    border: "1px solid #8bc34a",
    borderRadius: 4,
    cursor: "grab",
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} {...attributes} {...listeners} style={style}>
      {content}
    </div>
  );
}

// const { ready, error } = useEsbuild();
// const { exportPage, loading, error: exportError } = useExportLandingPage();

// return (
//   <div className="p-10 text-center h-screen w-screen flex flex-col justify-center items-center">
//     {error && (
//       <div style={{ color: "red", marginBottom: 8 }}>
//         Compiler error: {error.message}
//       </div>
//     )}

//     {exportError && (
//       <div className="text-red-600 mb-4">
//         Export error: {exportError.message}
//       </div>
//     )}

//     <Button onClick={exportPage} disabled={!ready}>
//       {!ready
//         ? "Loading Compiler..."
//         : loading
//         ? "Exporting..."
//         : "Export Landing Page"}
//     </Button>
//   </div>
// );
