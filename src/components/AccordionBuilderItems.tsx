import { Plus } from "lucide-react";
import { memo } from "react";

import { DEFAULT_CONTAINER } from "@/constants";
import { getUUID } from "@/helpers";
import type { IBuilderItem, IBuilderItemCollapse } from "@/types";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import CollapsableSection from "./CollapsableSection";
import { Button } from "./ui/button";

const accordionBuilderItems: {
  id: string;
  title: string;
  image: string;
  view: IBuilderItemCollapse["view"];
}[] = [
  {
    id: "accordion-01",
    title: "Simple",
    image: "/acc-01.png",
    view: "accordion-simple",
  },
  {
    id: "accordion-02",
    title: "With arrows",
    image: "/acc-02.png",
    view: "accordion-with-arrows",
  },
  {
    id: "accordion-03",
    title: "With plus/minus",
    image: "/acc-03.png",
    view: "accordion-with-plus-minus",
  },
  {
    id: "accordion-04",
    title: "Tight",
    image: "/acc-04.png",
    view: "accordion-tight",
  },
];

const accordionDefaultData: IBuilderItemCollapse["content"] = [
  {
    id: getUUID(),
    title: "How do I create an account?",
    text: 'Click the "Sign Up" button in the top right corner and follow the registration process.',
  },
  {
    id: getUUID(),
    title: "I forgot my password. What should I do?",
    text: 'Click on "Forgot Password" on the login page and follow the instructions sent to your email.',
  },
  {
    id: getUUID(),
    title: "How do I update my profile information?",
    text: 'Go to "My Account" settings and select "Edit Profile" to make changes.',
  },
];

interface IAccordionBuilderItemsProps {
  addBuilderItem: (item: IBuilderItem) => void;
}

const AccordionBuilderItems = ({
  addBuilderItem,
}: IAccordionBuilderItemsProps) => {
  const onAddButtonClick = (view: IBuilderItemCollapse["view"]): void => {
    const newAccordion: IBuilderItemCollapse = {
      id: getUUID(),
      type: "collapse",
      entity: "multiple",
      view,
      content: accordionDefaultData,
      container: DEFAULT_CONTAINER,
    };

    addBuilderItem(newAccordion);
  };

  return (
    <CollapsableSection title="Accordion">
      <div className="flex flex-row flex-wrap gap-2">
        {accordionBuilderItems.map((item) => (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild className="cursor-pointer">
              <Button
                size="sm"
                className="w-fit flex-grow"
                onClick={() => onAddButtonClick(item.view)}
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

export default memo(AccordionBuilderItems);
