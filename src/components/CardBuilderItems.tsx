import { Plus } from "lucide-react";
import { memo } from "react";

import { DEFAULT_CARD_IMAGE, DEFAULT_CONTAINER } from "@/constants";
import { getUUID, hexToRgbObject } from "@/helpers";
import type { IBuilderItemCard } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import CollapsableSection from "./CollapsableSection";
import { Button } from "./ui/button";

const cardBuilderItems: {
  id: string;
  title: string;
  image: string;
}[] = [
  {
    id: "card-01",
    title: "Default Card",
    image: "/card-01.png",
  },
];

const cardDefaultData: IBuilderItemCard["content"] = [
  {
    id: getUUID(),
    title: "Card Title",
    text: "Card Text. Lorem ipsum dolor sit amet consectetur adipiscing elit. Lorem ipsum dolor sit amet consectetur adipiscing elit.",
    revert: false,
    size: "card-sm",
    image: DEFAULT_CARD_IMAGE,
    link: {
      text: "Shadcn UI",
      href: "https://ui.shadcn.com/",
    },
    textColor: hexToRgbObject("#000000"),
    backgroundColor: hexToRgbObject("#ffffff"),
  },
];

interface ICardBuilderItemsProps {
  addBuilderItem: (item: IBuilderItemCard) => void;
}

const CardBuilderItems = ({ addBuilderItem }: ICardBuilderItemsProps) => {
  const onAddButtonClick = (): void => {
    const newCard: IBuilderItemCard = {
      id: getUUID(),
      type: "card",
      content: cardDefaultData,
      container: DEFAULT_CONTAINER,
    };

    addBuilderItem(newCard);
  };

  return (
    <CollapsableSection title="Card">
      <div className="flex flex-row flex-wrap gap-2">
        {cardBuilderItems.map((item) => (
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

export default memo(CardBuilderItems);
