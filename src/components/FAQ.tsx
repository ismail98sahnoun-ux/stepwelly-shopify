import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "We offer free shipping on all orders. Delivery takes usually 5-10 business days."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day money-back guarantee. If you're not completely satisfied with your purchase, you can return it for a full refund within 30 days."
    },
    {
      question: "Are the insoles suitable for all shoe types?",
      answer: "Yes! Our insoles are designed to fit most shoe types including sneakers, dress shoes, boots, and athletic footwear. They can be easily trimmed to fit your exact size."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship worldwide! International shipping times vary by location but typically take 5-10 business days."
    },
    {
      question: "How do I choose the right size?",
      answer: "Our products come in standard shoe sizes. Simply select your regular shoe size when ordering. All insoles can be trimmed for a perfect fit if needed."
    },
    {
      question: "Can I track my order?",
      answer: "Absolutely! Once your order ships, you'll receive a tracking number via email so you can monitor your delivery every step of the way."
    },
    {
      question: "Why are your prices so competitive?",
      answer: "We keep our prices low by not investing heavily in expensive packaging. This allows us to deliver more ecologically and at a cheaper cost, passing the savings directly to you while being kinder to the environment!"
    }
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          Frequently Asked <span className="text-primary">Questions</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          Everything you need to know about our products and services
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left text-lg font-semibold">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
