import { useId, type ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ICollapsableSectionProps {
  title: string;
  children: ReactNode;
}

const CollapsableSection = ({ title, children }: ICollapsableSectionProps) => {
  const id = useId();

  return (
    <Accordion type="single" collapsible>
      <AccordionItem
        value={id}
        className="border-accent dark:border-accent/50 rounded-md border!"
      >
        <AccordionTrigger className="bg-accent dark:bg-accent/50 cursor-pointer px-2 data-[state=open]:rounded-b-none">
          {title}
        </AccordionTrigger>
        <AccordionContent className="bg-muted px-2 pt-4">
          <div className="flex flex-col gap-2">{children}</div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default CollapsableSection;
