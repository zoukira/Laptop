import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

export const FAQPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold tracking-tight mb-8 text-center">Frequently Asked Questions</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Orders & Shipping</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How long does shipping take?</AccordionTrigger>
              <AccordionContent>
                Standard shipping typically takes 3-5 business days within the continental US. 
                We also offer expedited 2-day shipping for faster delivery.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Do you ship internationally?</AccordionTrigger>
              <AccordionContent>
                Currently, we only ship to addresses within the United States. We are working on expanding our shipping capabilities.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How can I track my order?</AccordionTrigger>
              <AccordionContent>
                Once your order ships, you will receive a confirmation email with a tracking number. 
                You can use this number on our website or the carrier's site to track your package.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Returns & Warranty</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-4">
              <AccordionTrigger>What is your return policy?</AccordionTrigger>
              <AccordionContent>
                We offer a 30-day money-back guarantee on all products. If you are not satisfied with your purchase, 
                you can return it within 30 days for a full refund, provided it is in its original condition.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Do your laptops come with a warranty?</AccordionTrigger>
              <AccordionContent>
                Yes! All new laptops come with a standard 1-year manufacturer warranty. 
                Our refurbished units include a comprehensive 1-year TechVault warranty covering hardware defects.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Product Information</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-6">
              <AccordionTrigger>What does "Refurbished Grade A" mean?</AccordionTrigger>
              <AccordionContent>
                Grade A refurbished laptops are in excellent condition with minimal to no signs of wear. 
                They have been fully tested, cleaned, and restored to factory settings.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-7">
              <AccordionTrigger>Can I upgrade the RAM or storage?</AccordionTrigger>
              <AccordionContent>
                Many of our Windows laptops allow for RAM and storage upgrades. 
                Please check the specific product specifications or contact our support team for compatibility questions.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </div>
  );
};
