import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { QUESTIONS, analyzeAnswers, type Answer } from "@/lib/express-audit";
export function ExpressAudit({
  onDocument,
}: {
  onDocument: (id: number, circumstances: string) => void;
}) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const result = analyzeAnswers(answers);
  function answer(value: Answer) {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = value;
      return next;
    });
    if (step === 7) setFinished(true);
    else setStep(step + 1);
  }
  return (
    <section id="audit" className="section-band">
      <div className="section-inner">
        <div className="section-kicker">01 / ПРОВЕРКА ОБСТОЯТЕЛЬСТВ</div>
        <h2>Экспресс-аудит дела по ст. 12.26</h2>
        <p className="section-intro">
          Не вердикт и не прогноз суда. Восемь вопросов, чтобы определить, какие обстоятельства
          стоит проверить.
        </p>
        <div className="audit-tool mt-9 rounded-lg border border-border bg-card p-5 md:p-9">
          {!finished ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
                <span className="font-mono">ВОПРОС {String(step + 1).padStart(2, "0")} / 08</span>
                <span>Ответы остаются в вашем браузере</span>
              </div>
              <div
                className="quiz-progress mt-4"
                role="progressbar"
                aria-label="Прогресс аудита"
                aria-valuenow={step + 1}
                aria-valuemin={0}
                aria-valuemax={8}
              >
                {QUESTIONS.map((_, i) => (
                  <span key={i} className={i <= step ? "bg-primary" : "bg-secondary"} />
                ))}
              </div>
              <div className="quiz-question flex min-h-44 items-center justify-center py-7">
                <h3 className="max-w-3xl text-xl font-semibold leading-relaxed md:text-2xl">
                  {QUESTIONS[step]}
                </h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    { value: "yes", label: "Да", icon: Check },
                    { value: "no", label: "Нет", icon: AlertTriangle },
                    { value: "unknown", label: "Не помню", icon: CircleHelp },
                  ] as const
                ).map((o) => (
                  <Button
                    key={o.value}
                    variant={answers[step] === o.value ? "default" : "outline"}
                    className="h-14 text-base"
                    onClick={() => answer(o.value)}
                  >
                    <o.icon />
                    {o.label}
                    <ArrowRight className="ml-auto" />
                  </Button>
                ))}
              </div>
              <div className="mt-6 flex justify-between gap-3">
                <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
                  <ArrowLeft />
                  Назад
                </Button>
                <span className="self-center text-sm text-muted-foreground">
                  «Не помню» — тоже честный ответ
                </span>
              </div>
            </>
          ) : (
            <div aria-live="polite">
              <ShieldCheck className="mx-auto size-10 text-primary" />
              <p className="mt-4 text-sm uppercase text-muted-foreground">
                Индекс процессуальных зацепок
              </p>
              <h3 className="mt-2 text-3xl font-bold text-primary">{result.index}</h3>
              <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
                Даже высокий индекс не означает высокий шанс прекращения дела. Доводы нужно
                подтвердить материалами и настойчиво отстаивать в суде.
              </p>
              {result.unknown > 0 && (
                <p className="mt-4 text-amber">
                  Неизвестных ответов: {result.unknown}. Эти обстоятельства требуют дополнительной
                  проверки.
                </p>
              )}
              <div className="mt-7 space-y-4">
                {result.findings.length === 0 ? (
                  <p className="rounded-md border border-border p-5">
                    По ответам явных зацепок не обнаружено. Это не подтверждает законность всех
                    действий инспектора.
                  </p>
                ) : (
                  result.findings.map((f) => (
                    <article key={f.question} className="border-t border-border py-5">
                      <div className="text-sm text-primary">
                        {f.kind === "evidence" ? "Доказательство" : "Возможный довод"} / {f.law}
                      </div>
                      <h4 className="mt-2 text-lg font-semibold">{f.title}</h4>
                      <p className="mx-auto mt-2 max-w-2xl text-base text-muted-foreground">
                        {f.detail}
                      </p>
                      <a
                        className="mt-3 inline-block text-sm text-primary underline underline-offset-4"
                        href="https://www.consultant.ru/document/cons_doc_LAW_34661/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Открыть КоАП РФ
                      </a>
                      <div className="mt-4">
                        <Button
                          variant="outline"
                          onClick={() =>
                            onDocument(
                              f.template,
                              `${f.title}.\n[Опишите подтверждающие обстоятельства и доказательства]`,
                            )
                          }
                        >
                          <FileText />
                          Подготовить документ
                        </Button>
                      </div>
                    </article>
                  ))
                )}
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button onClick={() => onDocument(result.findings[0]?.template ?? 0, "")}>
                  <FileText />
                  Перейти к конструктору
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setStep(0);
                    setAnswers([]);
                    setFinished(false);
                  }}
                >
                  <RotateCcw />
                  Пройти заново
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
