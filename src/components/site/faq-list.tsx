import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Content } from "@/content/en";

export function FaqList({ items }: { items: Content["faqs"] }) {
  return (
    <Accordion className="w-full">
      {items.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id}>
          <AccordionTrigger className="py-5 text-base font-semibold md:text-lg">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-base text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
