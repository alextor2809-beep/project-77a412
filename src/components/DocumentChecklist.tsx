import * as React from "react";
import { CheckSquare, ChevronDown, Square } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChecklistItem {
  id: string;
  title: string;
  summary: string;
  auditFocus: string;
}

const DOCUMENTS: ChecklistItem[] = [
  {
    id: "removal",
    title: "Протокол об отстранении от управления",
    summary: "Первичный документ, фиксирующий момент начала процессуальных действий.",
    auditFocus:
      "Проверяется точное время составления до минуты (должно предшествовать освидетельствованию), основания отстранения, подписи двух понятых либо отметка о видеозаписи.",
  },
  {
    id: "on-site-act",
    title: "Акт освидетельствования на месте + чек алкотестера",
    summary: "Фиксирует результат продувки на месте либо отказ от неё.",
    auditFocus:
      "Сверяется заводской номер прибора и дата поверки, совпадение времени на бумажном чеке и в акте, наличие подписи понятых или непрерывной видеозаписи.",
  },
  {
    id: "referral",
    title: "Протокол о направлении на МОСО",
    summary: "Ключевой документ для квалификации по ч. 1 ст. 12.26 КоАП РФ.",
    auditFocus:
      "Проверяется хронология (после отстранения и освидетельствования на месте), конкретное основание направления, формулировка отказа, разъяснение ст. 51 Конституции и ст. 25.1 КоАП РФ.",
  },
  {
    id: "moso-act",
    title: "Акт МОСО",
    summary: "Медицинский акт (если доставляли в медучреждение).",
    auditFocus:
      "Проверяется лицензия медорганизации, соблюдение порядка проведения освидетельствования (Приказ Минздрава № 933н), фиксация отказа врачом и время заполнения.",
  },
  {
    id: "reports",
    title: "Рапорты инспекторов",
    summary: "Служебные рапорты сотрудников ДПС, приобщённые к делу.",
    auditFocus:
      "Выявляются противоречия в обстоятельствах остановки, времени и последовательности действий между рапортом, протоколами и видеозаписью.",
  },
  {
    id: "court-rulings",
    title: "Определения суда",
    summary: "Определения о принятии дела, возвращении, переносе или назначении заседаний.",
    auditFocus:
      "Проверяется подсудность, соблюдение сроков извещения, законность приостановления срока давности при пересылке и процессуальные ошибки на стадии подготовки.",
  },
  {
    id: "video",
    title: "Видеозапись с регистратора / нагрудной камеры",
    summary: "Диск или флешка в материалах дела, заменяющие понятых.",
    auditFocus:
      "Проверяется непрерывность записи, читаемость и слышимость разъяснения прав, факт предложения пройти МОСО и соответствие времени на видео времени в протоколах.",
  },
];

export function DocumentChecklist() {
  const [expandedId, setExpandedId] = React.useState<string | null>("removal");
  const [checkedIds, setCheckedIds] = React.useState<Record<string, boolean>>({});

  const toggleCheck = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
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
              Нажмите на любой документ, чтобы увидеть, какие именно нарушения и несостыковки в нём
              проверяются.
            </p>
          </div>
          <div className="rounded-md border border-border bg-card px-4 py-2.5 font-mono text-base font-medium text-muted-foreground">
            Отмечено: <span className="text-foreground">{checkedCount}</span> / {DOCUMENTS.length}
          </div>
        </div>

        <div className="gloss-panel mt-8 divide-y divide-border overflow-hidden rounded-lg border border-border">
          {DOCUMENTS.map((doc, index) => {
            const isOpen = expandedId === doc.id;
            const isChecked = Boolean(checkedIds[doc.id]);
            return (
              <div key={doc.id}>
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : doc.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setExpandedId(isOpen ? null : doc.id);
                    }
                  }}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 transition-colors hover:bg-accent/50"
                >
                  <button
                    type="button"
                    onClick={(e) => toggleCheck(doc.id, e)}
                    aria-label={`Отметить «${doc.title}»`}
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
                    <p className="mt-1 text-base text-muted-foreground">{doc.summary}</p>
                  </div>

                  <ChevronDown
                    className={cn(
                      "mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen && "rotate-180 text-primary",
                    )}
                  />
                </div>

                {isOpen && (
                  <div className="border-t border-border/80 bg-background/75 px-5 py-5">
                    <div className="font-mono text-sm font-semibold uppercase tracking-wider text-primary">
                      Что проверяется при аудите
                    </div>
                    <p className="mt-1.5 text-base leading-relaxed text-foreground">
                      {doc.auditFocus}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}