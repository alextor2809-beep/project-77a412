import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  ScanLine,
  FileText,
  Scale,
  Check,
  LockKeyhole,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExpressAudit } from "@/components/ExpressAudit";
import { DocumentBuilder, type BuilderSelection } from "@/components/DocumentBuilder";
import { LegalIntake } from "@/components/LegalIntake";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Анти-Шаблон 12.26 — Честный аудит протоколов и конструктор защиты" },
      {
        name: "description",
        content:
          "Экспресс-аудит по восьми процессуальным точкам и конструктор ходатайств по ст. 12.26 КоАП РФ. Два документа бесплатно, без обещаний возврата прав.",
      },
      { property: "og:title", content: "Анти-Шаблон 12.26 — Честный аудит протоколов ГИБДД" },
      {
        property: "og:description",
        content:
          "Проверьте обстоятельства дела и подготовьте процессуальные документы. Бесплатный аудит, DOC и TXT, личный разбор материалов.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const [selection, setSelection] = useState<BuilderSelection>({
    id: 0,
    circumstances: "",
    version: 0,
  });
  const [expanded, setExpanded] = useState(false);
  const [menu, setMenu] = useState(false);
  function openDocument(id = 0, circumstances = "") {
    setSelection((prev) => ({ id, circumstances, version: prev.version + 1 }));
    setExpanded(true);
  }
  const navigation = (
    <>
      <Button asChild variant="ghost">
        <a href="#audit" onClick={() => setMenu(false)}>
          Экспресс-аудит
        </a>
      </Button>
      <Button asChild variant="ghost">
        <a href="#builder" onClick={() => setMenu(false)}>
          Документы
        </a>
      </Button>
      <Button asChild variant="ghost">
        <a href="#personal" onClick={() => setMenu(false)}>
          Личный разбор
        </a>
      </Button>
    </>
  );
  return (
    <div className="relative min-h-screen">
      <header className="site-header sticky top-0 z-40 border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a
            href="#"
            className="flex items-center gap-3 text-left"
            aria-label="Анти-Шаблон 12.26 — в начало"
          >
            <span className="brand-symbol">
              <Scale className="size-6" />
            </span>
            <span className="font-display text-lg font-bold">
              АНТИ-ШАБЛОН <span className="text-primary">12.26</span>
              <span className="block text-sm font-normal text-muted-foreground">
                Честный аудит. Осознанная защита.
              </span>
            </span>
          </a>
          <nav aria-label="Основная навигация" className="hidden items-center gap-1 md:flex">
            {navigation}
          </nav>
          <Button
            aria-label={menu ? "Закрыть меню" : "Открыть меню"}
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
        {menu && (
          <nav
            aria-label="Мобильная навигация"
            className="flex flex-col border-t border-border px-5 py-3 md:hidden"
          >
            {navigation}
          </nav>
        )}
      </header>
      <main>
        <section className="hero-section border-b border-border">
          <div className="mx-auto max-w-5xl px-5 pb-12 pt-12 md:pb-14 md:pt-16">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
              <span className="size-2 rounded-full bg-primary" />
              Независимые инструменты защиты · КоАП РФ
            </p>
            <p className="mt-6 font-display text-2xl font-semibold text-foreground md:text-3xl">
              Анти-Шаблон <span className="text-primary">12.26</span>
            </p>
            <h1 className="mx-auto mt-4 max-w-5xl text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              Честная проверка протоколов по ст. 12.26 КоАП РФ и конструктор ходатайств{" "}
              <span className="text-primary">без сказок про «90% возврата прав»</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Не платите 50 000 ₽ за пустые обещания. Проверьте документы на грубые процессуальные
              ошибки и подготовьте ходатайства для суда. Ответы в анкете — повод изучить
              доказательства, а не гарантия прекращения дела.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                className="h-auto min-h-14 whitespace-normal px-6 py-4 text-base font-semibold"
              >
                <a href="#audit">
                  <ScanLine />
                  Пройти аудит протокола бесплатно
                  <ArrowRight />
                </a>
              </Button>
              <Button
                variant="outline"
                className="h-auto min-h-14 whitespace-normal px-6 py-4 text-base"
                onClick={() => openDocument()}
              >
                <FileText />
                Сразу составить ходатайство
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-primary" />8 процессуальных точек
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-primary" />2 документа бесплатно
              </span>
              <span className="flex items-center gap-2">
                <LockKeyhole className="size-4 text-primary" />
                Без регистрации
              </span>
            </div>
            <div className="mt-9 border-t border-border pt-5">
              <p className="text-sm text-muted-foreground">
                Судебная статистика — не вероятность исхода вашего дела.
              </p>
              <a
                className="mt-2 inline-block text-sm text-amber underline underline-offset-4"
                href="https://cdep.ru/index.php?id=79&item=8942"
                target="_blank"
                rel="noreferrer"
              >
                Официальные отчёты Судебного департамента при Верховном Суде РФ ↗
              </a>
            </div>
          </div>
        </section>
        <section className="section-band border-b border-border">
          <div className="section-inner">
            <div className="section-kicker">ПРИНЦИПЫ СЕРВИСА</div>
            <h2>Не обещания. Процессуальные инструменты.</h2>
            <p className="section-intro">Почему этот сервис честнее громких обещаний автоюристов</p>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  number: "01",
                  title: "Без иллюзий",
                  text: "Показываем направления проверки и ограничения. Не выдаём индекс зацепок за процент выигранных дел.",
                },
                {
                  icon: ScanLine,
                  number: "02",
                  title: "Точный поиск ошибок",
                  text: "Восемь ключевых точек: порядок направления, понятые и видео, права, провокация, тайминги, подписи и доказательства.",
                },
                {
                  icon: FileText,
                  number: "03",
                  title: "Готовые документы",
                  text: "Ходатайства с вашими данными, правовыми основаниями и обстоятельствами. Предпросмотр и файлы DOC / TXT.",
                },
              ].map((item) => (
                <article
                  key={item.number}
                  className="principle-card rounded-lg border border-border bg-card p-6"
                >
                  <div className="flex items-center justify-between">
                    <item.icon className="size-7 text-primary" />
                    <span className="font-mono text-sm text-muted-foreground">{item.number}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
            <a href="#audit" className="mt-7 inline-flex items-center gap-2 text-sm text-primary">
              К проверке обстоятельств
              <ArrowDown className="size-4" />
            </a>
          </div>
        </section>
        <ExpressAudit onDocument={openDocument} />
        <DocumentBuilder selection={selection} expanded={expanded} onExpandedChange={setExpanded} />
        <LegalIntake />
      </main>
      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-4xl px-5">
          <Scale className="mx-auto size-6 text-primary" />
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Сервис предоставляет автоматизированные информационно-технические инструменты для
            подготовки процессуальных документов и не является адвокатским образованием. Итоговое
            решение по делу принимает суд.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Анти-Шаблон 12.26 · Честный аудит протоколов ГИБДД и конструктор защиты
          </p>
        </div>
      </footer>
    </div>
  );
}
