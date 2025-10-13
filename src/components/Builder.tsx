import {
  closestCenter,
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { ReactNode } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/store/app";

interface IBuilderProps {
  children: ReactNode;
}

const Builder = ({ children }: IBuilderProps) => {
  const [items, setItems] = useAppStore(
    useShallow((state) => [state.items, state.setItems]),
  );

  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis]}
      autoScroll={{
        enabled: true,
        threshold: {
          x: 80,
          y: 60,
        },
        acceleration: 15,
      }}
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
        <DragOverlay dropAnimation={null} adjustScale />
        {children}
      </SortableContext>
    </DndContext>
  );
};

export default Builder;
