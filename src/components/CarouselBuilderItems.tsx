import { Plus } from "lucide-react";
import { memo } from "react";

import { DEFAULT_CONTAINER, DEFAULT_CAROUSEL_IMAGES } from "@/constants";
import { getUUID } from "@/helpers";
import type { IBuilderItemCarousel } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import CollapsableSection from "./CollapsableSection";
import { Button } from "./ui/button";

const carouselBuilderItems: {
  id: string;
  title: string;
  image: string;
  orientation?: IBuilderItemCarousel["content"][number]["orientation"];
}[] = [
  {
    id: "carousel-01",
    title: "Horizontal Carousel",
    image: "/carousel-horizontal-01.png",
    orientation: "carousel-horizontal",
  },
  {
    id: "carousel-02",
    title: "Vertical Carousel",
    image: "/carousel-vertical-01.png",
    orientation: "carousel-vertical",
  },
];

const carouselDefaultData: IBuilderItemCarousel["content"] = [
  {
    id: getUUID(),
    images: [
      {
        id: getUUID(),
        image: DEFAULT_CAROUSEL_IMAGES.EIS,
      },
      {
        id: getUUID(),
        image: DEFAULT_CAROUSEL_IMAGES.GRAPE,
      },
      {
        id: getUUID(),
        image: DEFAULT_CAROUSEL_IMAGES.LEMON,
      },
      {
        id: getUUID(),
        image: DEFAULT_CAROUSEL_IMAGES.ORANGE,
      },
      {
        id: getUUID(),
        image: DEFAULT_CAROUSEL_IMAGES.PINEAPPLE,
      },
      {
        id: getUUID(),
        image: DEFAULT_CAROUSEL_IMAGES.CHERRY,
      },
      {
        id: getUUID(),
        image: DEFAULT_CAROUSEL_IMAGES.STRAWBERRY,
      },
    ],
  },
];

interface ICarouselBuilderItemsProps {
  addBuilderItem: (item: IBuilderItemCarousel) => void;
}

const CarouselBuilderItems = ({
  addBuilderItem,
}: ICarouselBuilderItemsProps) => {
  const onAddButtonClick = (
    orientation: IBuilderItemCarousel["content"][number]["orientation"],
  ): void => {
    const newCarousel: IBuilderItemCarousel = {
      id: getUUID(),
      type: "carousel",
      content: carouselDefaultData.map((item) => ({
        ...item,
        orientation,
      })),
      container: DEFAULT_CONTAINER,
    };

    addBuilderItem(newCarousel);
  };

  return (
    <CollapsableSection title="Carousel">
      <div className="flex flex-row flex-wrap gap-2">
        {carouselBuilderItems.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild className="cursor-pointer">
              <Button
                size="sm"
                className="w-fit grow"
                onClick={() => onAddButtonClick(item.orientation)}
              >
                {item.title} <Plus className="size-3" />
              </Button>
            </TooltipTrigger>

            <TooltipContent className="p-3" side="right" arrowPadding={30}>
              <img src={item.image} alt={item.title} className="rounded-lg" />
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </CollapsableSection>
  );
};

export default memo(CarouselBuilderItems);
