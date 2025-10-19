import { Plus } from "lucide-react";
import { memo } from "react";

import { DEFAULT_CONTAINER } from "@/constants";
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
    image:
      "data:image/webp;base64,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",
    rounded: "none",
    hasRing: false,
    ringColor: undefined,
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
