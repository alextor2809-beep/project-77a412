import * as React from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { AlertTriangle, CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { calculateStatuteOfLimitations, pluralizeDays } from "@/lib/statute-calc";

export function StatuteCalculator() {
  const [protocolDate, setProtocolDate] = React.useState<Date | undefined>(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 3);
    return d;
  });
  const [open, setOpen] = React.useState(false);
  const [transferRequested, setTransferRequested] = React.useState(false);

  const result = React.useMemo(
    () => (protocolDate ? calculateStatuteOfLimitations(protocolDate) : null),
    [protocolDate],
  );

  return (
    <section id="calculator" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-5">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-primary">
          ст. 4.5 КоАП РФ
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Калькулятор срока давности привлечения
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
          По делам об административных правонарушениях по ст. 12.26 КоАП РФ постановление не может
          быть вынесено по истечении 1 года со дня совершения.
        </p>

        <div className="gloss-panel mt-8 grid gap-6 rounded-lg border border-border p-6 md:grid-cols-2 md:p-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="protocol-date-btn" className="text-base font-semibold text-foreground">
                Дата составления протокола
              </Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id="protocol-date-btn"
                    variant="outline"
                    className={cn(
                      "h-12 w-full justify-center border-input bg-background px-4 text-center text-base font-medium text-foreground hover:border-primary",
                      !protocolDate && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2.5 h-5 w-5 text-primary" />
                    {protocolDate ? (
                      format(protocolDate, "d MMMM yyyy", { locale: ru })
                    ) : (
                      <span>Выберите дату протокола</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={protocolDate}
                    onSelect={(date) => {
                      setProtocolDate(date);
                      setOpen(false);
                    }}
                    disabled={(date) => date > new Date()}
                    locale={ru}
                    className="pointer-events-auto p-3"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex flex-col items-center gap-4 rounded-md border border-border bg-background/60 p-5">
              <div className="space-y-2">
                <Label htmlFor="transfer-switch" className="text-base font-semibold leading-snug text-foreground">
                  Заявлялось ли ходатайство о переносе дела по месту жительства?
                </Label>
                <p className="text-base font-semibold text-primary">
                  {transferRequested ? "Да, заявлялось" : "Нет, не заявлялось"}
                </p>
              </div>
              <Switch
                id="transfer-switch"
                checked={transferRequested}
                onCheckedChange={setTransferRequested}
                aria-label="Заявлялось ли ходатайство о переносе дела по месту жительства"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-border bg-background p-5">
            {result ? (
              <>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                      Точная дата истечения 1 года
                    </div>
                    <div className="mt-1 font-mono text-3xl font-bold text-foreground">
                      {format(result.expirationDate, "dd.MM.yyyy")}
                    </div>
                    <div className="mt-0.5 text-sm text-muted-foreground">
                      {format(result.expirationDate, "d MMMM yyyy 'г.'", { locale: ru })}
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                      {result.isExpired ? "Статус срока" : "Осталось до истечения"}
                    </div>
                    {result.isExpired ? (
                      <div className="mt-1 font-mono text-2xl font-bold text-primary">
                        Срок давности истёк ({Math.abs(result.daysRemaining)}{" "}
                        {pluralizeDays(result.daysRemaining)} назад)
                      </div>
                    ) : (
                      <div className="mt-1 font-mono text-4xl font-bold text-primary">
                        {result.daysRemaining} {pluralizeDays(result.daysRemaining)}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className={cn(
                    "mt-5 flex flex-col items-center gap-3 rounded-md border p-4 text-base leading-relaxed",
                    transferRequested
                      ? "border-primary/70 bg-primary/15 text-foreground"
                      : "border-border bg-muted/40 text-muted-foreground",
                  )}
                >
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>
                    {transferRequested
                      ? "Внимание: при удовлетворении ходатайства о пересылке дела по месту жительства срок давности приостанавливается с момента удовлетворения ходатайства до поступления материалов в суд по месту жительства (ч. 5 ст. 4.5 КоАП РФ). Прибавьте к указанной дате фактическое время почтового пробега."
                      : "Учитывайте: если в дальнейшем будет заявлено и удовлетворено ходатайство о пересылке дела по месту жительства, срок давности приостановится на время почтового пробега."}
                  </span>
                </div>
              </>
            ) : (
              <p className="text-base text-muted-foreground">
                Выберите дату составления протокола, чтобы увидеть расчёт.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}