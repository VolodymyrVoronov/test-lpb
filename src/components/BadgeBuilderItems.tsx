import { Plus } from "lucide-react";
import { memo } from "react";

import { DEFAULT_CONTAINER } from "@/constants";
import { getUUID } from "@/helpers";
import type { IBuilderItem, IBuilderItemBadge } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import CollapsableSection from "./CollapsableSection";
import { Button } from "./ui/button";

const badgeBuilderItems: {
  id: string;
  title: string;
  image: string;
}[] = [
  {
    id: "badge-01",
    title: "Default Badge",
    image: "/badge-01.png",
  },
];

const badgeDefaultData: IBuilderItemBadge["content"] = [
  {
    id: getUUID(),
    text: "Badge",
    badge: ["badge-primary"],
    size: "badge-md",
    icon: "",
    iconPosition: "start",
  },
];

interface IBadgeBuilderItemsProps {
  addBuilderItem: (item: IBuilderItem) => void;
}

const BadgeBuilderItems = ({ addBuilderItem }: IBadgeBuilderItemsProps) => {
  const onAddButtonClick = (): void => {
    const newBadge: IBuilderItemBadge = {
      id: getUUID(),
      type: "badge",
      content: badgeDefaultData,
      container: DEFAULT_CONTAINER,
    };

    addBuilderItem(newBadge);
  };

  return (
    <CollapsableSection title="Badge">
      <div className="flex flex-row flex-wrap gap-2">
        {badgeBuilderItems.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild className="cursor-pointer">
              <Button
                size="sm"
                className="w-fit grow"
                onClick={onAddButtonClick}
              >
                {item.title} <Plus className="size-3" />
              </Button>
            </TooltipTrigger>

            <TooltipContent>
              <img src={item.image} alt={item.title} className="rounded-lg" />
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </CollapsableSection>
  );
};

export default memo(BadgeBuilderItems);
