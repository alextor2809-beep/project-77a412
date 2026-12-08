import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/lib/site-content";

export function LegalFAQ() {
  return (
    <section id="faq" className="section-band border-t border-border">
      <div className="section-inner max-w-4xl">
        <div className="section-kicker">04 / ПРАВОВЫЕ ОРИЕНТИРЫ</div>
        <h2>Частые вопросы по ст. 12.26 КоАП РФ</h2>
        <p className="section-intro">Сроки, доказательства и обжалование — без гарантий судебного исхода.</p>
        <Accordion type="single" collapsible className="mt-9 border-t border-border">
          {FAQ.map((item, index) => (
            <AccordionItem value={`question-${index}`} key={item.question}>
              <AccordionTrigger className="gap-5 py-6 text-base font-semibold md:text-lg">{item.question}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                <p>{item.answer}</p>
                <a href={item.source} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-primary underline underline-offset-4">{item.law} ↗</a>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}