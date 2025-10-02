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
      <AccordionItem value={id}>
        <AccordionTrigger>{title}</AccordionTrigger>
        <AccordionContent>
          <div className="flex flex-col gap-2">{children}</div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default CollapsableSection;
