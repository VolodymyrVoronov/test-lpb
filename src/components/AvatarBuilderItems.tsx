import { Plus } from "lucide-react";
import { memo } from "react";

import { DEFAULT_AVATAR_IMAGE, DEFAULT_CONTAINER } from "@/constants";
import { getUUID } from "@/helpers";
import type { IBuilderItem, IBuilderItemAvatar } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import CollapsableSection from "./CollapsableSection";
import { Button } from "./ui/button";

const avatarBuilderItems: {
  id: string;
  title: string;
  image: string;
}[] = [
  {
    id: "avatar-01",
    title: "Default Avatar",
    image: "/avatar-01.png",
  },
];

const avatarDefaultData: IBuilderItemAvatar["content"] = [
  {
    id: getUUID(),
    image: DEFAULT_AVATAR_IMAGE,
    rounded: "none",
    hasRing: false,
    ringColor: "ring-primary",
    hasPresenceIndicator: false,
    size: "md",
    mask: undefined,
  },
];

interface IAvatarBuilderItemsProps {
  addBuilderItem: (item: IBuilderItem) => void;
}

const AvatarBuilderItems = ({ addBuilderItem }: IAvatarBuilderItemsProps) => {
  const onAddButtonClick = (): void => {
    const newAvatar: IBuilderItemAvatar = {
      id: getUUID(),
      type: "avatar",
      content: avatarDefaultData,
      container: DEFAULT_CONTAINER,
    };

    addBuilderItem(newAvatar);
  };

  return (
    <CollapsableSection title="Avatar">
      <div className="flex flex-row flex-wrap gap-2">
        {avatarBuilderItems.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild className="cursor-pointer">
              <Button
                size="sm"
                className="w-fit flex-grow"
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

export default memo(AvatarBuilderItems);
