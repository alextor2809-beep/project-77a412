import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Clock, FileCheck2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatuteCalculator } from "@/components/StatuteCalculator";
import { DocumentChecklist } from "@/components/DocumentChecklist";
import { AuditForm } from "@/components/AuditForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ручной процессуальный аудит по ч. 1 ст. 12.26 КоАП РФ" },
      {
        name: "description",
        content:
          "Поиск несостыковок в таймингах, нарушений регламента МВД и оснований для затягивания процесса или прекращения дела по ч. 1 ст. 12.26 КоАП РФ.",
      },
      { property: "og:title", content: "Ручной процессуальный аудит по ч. 1 ст. 12.26 КоАП РФ" },
      {
        property: "og:description",
        content:
          "Только сухие факты по вашим протоколам: калькулятор срока давности ст. 4.5 КоАП РФ, чек-лист документов и ручной аудит за 24 часа.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const AUDIT_STEPS = [
  {
    num: "01",
    title: "Передача материалов",
    text: "Заполняете анкету и прикрепляете фото материалов дела.",
  },
  {
    num: "02",
    title: "Ручная сверка за 24 часа",
    text: "Я вручную сверяю все документы, тайминги и соблюдение регламента МВД (срок 24 часа).",
  },
  {
    num: "03",
    title: "Карта нарушений и шаблоны",
    text: "Вы получаете PDF-карту нарушений и готовые шаблоны ходатайств для суда.",
  },
];

function Index() {
  return (
    <div className="relative z-10 min-h-screen text-foreground">
      {/* 1. Hero */}
      <header className="relative overflow-hidden border-b border-border">
        <div className="mx-auto max-w-4xl px-5 py-20 md:py-28">
          <p className="font-mono text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Процессуальная аналитика • ч. 1 ст. 12.26 КоАП РФ
          </p>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Ручной процессуальный аудит материалов дела по ч. 1 ст. 12.26 КоАП РФ
          </h1>
          <div className="gold-rule mt-8" />
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Поиск несостыковок в таймингах, нарушений регламента МВД и оснований для затягивания
            процесса или прекращения дела. Без обещаний «100% вернём права» — только сухие факты по
            вашим протоколам.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <Button asChild size="lg" className="btn-cta h-13 px-8 text-base font-bold">
              <a href="#audit-form">
                Отправить дело на аудит
                <ArrowDown className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <span className="rounded-md border border-border bg-card px-4 py-2.5 font-mono text-sm font-medium text-foreground">
              Срок разбора — 24 часа • 5 000 ₽
            </span>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Личный кейс */}
        <section id="case" className="py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-5">
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-primary">
              Личный кейс
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Почему я в этом разбираюсь
            </h2>
            <div className="gloss-panel mt-8 rounded-lg border border-border p-6 md:p-10">
              <div aria-hidden className="gold-text text-5xl leading-none font-bold">
                «
              </div>
              <p className="mx-auto mt-3 max-w-3xl text-lg leading-relaxed text-foreground sm:text-xl">
                Я не потоковая юрфирма с колл-центром. Сейчас у меня самого идёт процесс по 12.26. Я
                досконально изучил регламент, нашёл процессуальные зацепки и смог затянуть
                рассмотрение в мировом суде уже на 6 месяцев. Знаю, на какие мелочи в рапортах и
                актах закрывают глаза обычные юристы.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-border pt-6 font-mono text-sm font-medium text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />6 месяцев в мировом суде по своему делу
                </span>
                <span className="flex items-center gap-2">
                  <FileCheck2 className="h-5 w-5 text-primary" />
                  Ручная сверка каждого протокола до минуты
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Калькулятор срока давности */}
        <StatuteCalculator />

        {/* 4. Чек-лист документов */}
        <DocumentChecklist />

        {/* 5. Как проходит аудит и стоимость */}
        <section id="pricing" className="border-t border-border py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-5">
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-primary">
              Порядок работы и тариф
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Как проходит аудит и стоимость
            </h2>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {AUDIT_STEPS.map((step) => (
                <div key={step.num} className="gloss-panel rounded-lg border border-border p-6">
                  <div className="gold-text font-mono text-sm font-semibold">ШАГ {step.num}</div>
                  <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="gloss-panel mt-8 flex flex-col items-center gap-6 rounded-lg border-2 border-primary/60 p-6 md:p-10">
              <div className="font-mono text-sm font-semibold uppercase tracking-wider text-primary">
                Фиксированная стоимость
              </div>
              <div className="text-2xl font-extrabold text-foreground sm:text-3xl">
                Полный аудит материалов дела — <span className="gold-text">5 000 ₽</span>
              </div>
              <p className="max-w-2xl text-base text-muted-foreground">
                PDF-карта всех найденных нарушений + готовые шаблоны ходатайств для суда за 24 часа.
              </p>
              <Button asChild size="lg" className="btn-cta h-13 px-10 text-base font-bold">
                <a href="#audit-form">Заказать аудит</a>
              </Button>
            </div>
          </div>
        </section>

        {/* 6. Форма пре-скрининга */}
        <AuditForm />
      </main>

      {/* 7. Футер */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-5 text-base leading-relaxed text-muted-foreground">
          <ShieldAlert className="h-6 w-6 text-primary" />
          <p>
            Услуги носят информационно-аналитический характер (технический и процессуальный анализ
            документов) и не являются адвокатской деятельностью.
          </p>
        </div>
      </footer>
    </div>
  );
}
