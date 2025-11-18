import { useTranslation } from "react-i18next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const { t } = useTranslation();
  
  const faqKeys = [
    { q: "faq.q1", a: "faq.a1" },
    { q: "faq.q2", a: "faq.a2" },
    { q: "faq.q3", a: "faq.a3" },
    { q: "faq.q4", a: "faq.a4" },
    { q: "faq.q5", a: "faq.a5" },
    { q: "faq.q6", a: "faq.a6" },
    { q: "faq.q7", a: "faq.a7" },
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 md:px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 break-words hyphens-auto px-4">
          {t("faq.title")}
        </h2>
        <p className="text-muted-foreground text-base md:text-lg px-4 break-words">
          Everything you need to know about our products and services
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqKeys.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left text-base md:text-lg font-semibold break-words hyphens-auto pr-4">
              {t(faq.q)}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-sm md:text-base break-words">
              {t(faq.a)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
