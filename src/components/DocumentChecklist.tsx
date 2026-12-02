import * as React from "react";
import { CheckSquare, Square } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChecklistItem {
  id: string;
  title: string;
  summary: string;
}

const DOCUMENTS: ChecklistItem[] = [
  {
    id: "removal",
    title: "Протокол об отстранении от управления",
    summary: "Первичный документ, фиксирующий момент начала процессуальных действий.",
  },
  {
    id: "on-site-act",
    title: "Акт освидетельствования на месте + чек алкотестера",
    summary: "Фиксирует результат продувки на месте либо отказ от неё.",
  },
  {
    id: "referral",
    title: "Протокол о направлении на МОСО",
    summary: "Ключевой документ для квалификации по ч. 1 ст. 12.26 КоАП РФ.",
  },
  {
    id: "moso-act",
    title: "Акт МОСО",
    summary: "Медицинский акт (если доставляли в медучреждение).",
  },
  {
    id: "reports",
    title: "Рапорты инспекторов",
    summary: "Служебные рапорты сотрудников ДПС, приобщённые к делу.",
  },
  {
    id: "court-rulings",
    title: "Определения суда",
    summary: "Определения о принятии дела, возвращении, переносе или назначении заседаний.",
  },
  {
    id: "video",
    title: "Видеозапись с регистратора / нагрудной камеры",
    summary: "Диск или флешка в материалах дела, заменяющие понятых.",
  },
];

export function DocumentChecklist() {
  const [checkedIds, setCheckedIds] = React.useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = Object.values(checkedIds).filter(Boolean).length;

  return (
    <section id="checklist" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-5">
        <div className="flex flex-col items-center gap-5">
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-primary">
              Ознакомление с делом
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Что нужно сфотографировать в суде
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
              Отмечайте документы по мере съёмки — список нужен, чтобы ничего не забыть в здании
              суда.
            </p>
          </div>
          <div className="rounded-md border border-border bg-card px-4 py-2.5 font-mono text-base font-medium text-muted-foreground">
            Отмечено: <span className="text-foreground">{checkedCount}</span> / {DOCUMENTS.length}
          </div>
        </div>

        <div className="gloss-panel mt-8 divide-y divide-border overflow-hidden rounded-lg border border-border">
          {DOCUMENTS.map((doc, index) => {
            const isChecked = Boolean(checkedIds[doc.id]);

            return (
              <div key={doc.id}>
                <div className="flex w-full items-center gap-4 px-5 py-4 transition-colors hover:bg-accent/50">
                  <button
                    type="button"
                    onClick={() => toggleCheck(doc.id)}
                    aria-label={`Отметить «${doc.title}»`}
                    aria-pressed={isChecked}
                    className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-primary"
                  >
                    {isChecked ? (
                      <CheckSquare className="h-5 w-5 text-primary" />
                    ) : (
                      <Square className="h-5 w-5" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-center gap-2.5">
                      <span className="font-mono text-sm font-semibold text-primary">
                        0{index + 1}
                      </span>
                      <span
                        className={cn(
                          "text-base font-bold text-foreground sm:text-lg",
                          isChecked && "text-muted-foreground line-through",
                        )}
                      >
                        {doc.title}
                      </span>
                    </div>
                    <p className="mt-1 text-center text-base text-muted-foreground">
                      {doc.summary}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
