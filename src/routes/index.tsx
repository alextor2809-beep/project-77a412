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
  UserCheck,
  SearchCheck,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExpressAudit } from "@/components/ExpressAudit";
import { DocumentBuilder, type BuilderSelection } from "@/components/DocumentBuilder";
import { LegalIntake } from "@/components/LegalIntake";
import { LegalFAQ } from "@/components/LegalFAQ";
import { SERVICE_NAME, SERVICE_SUBTITLE, SITE_URL, SEO_TITLE, SEO_DESCRIPTION, SITE_SCHEMA } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SEO_TITLE },
      {
        name: "description",
        content: SEO_DESCRIPTION,
      },
      {
        name: "keywords",
        content:
          "отказ от медосвидетельствования, ч. 1 ст. 12.26 КоАП РФ, как избежать лишения прав, образцы ходатайств в суд, аудит протокола ГИБДД",
      },
      { property: "og:title", content: SEO_TITLE },
      {
        property: "og:description",
        content: SEO_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: SERVICE_NAME },
      { property: "og:locale", content: "ru_RU" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SEO_TITLE },
      { name: "twitter:description", content: SEO_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(SITE_SCHEMA) }],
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
        <a href="#trust" onClick={() => setMenu(false)}>
          Опыт автора
        </a>
      </Button>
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
            className="flex min-w-0 items-center gap-3 text-left"
            aria-label={`${SERVICE_NAME} — в начало`}
          >
            <span className="brand-symbol">
              <Scale className="size-6" />
            </span>
            <span className="max-w-lg font-display text-base font-bold md:text-lg">
              <span className="text-primary-glow">{SERVICE_NAME}</span>
              <span className="block text-sm font-normal text-muted-foreground">
                {SERVICE_SUBTITLE}
              </span>
            </span>
          </a>
          <nav aria-label="Основная навигация" className="hidden shrink-0 items-center gap-1 lg:flex">
            {navigation}
          </nav>
          <Button
            aria-label={menu ? "Закрыть меню" : "Открыть меню"}
            variant="outline"
            size="icon"
            className="shrink-0 lg:hidden"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
        {menu && (
          <nav
            aria-label="Мобильная навигация"
            className="flex flex-col border-t border-border px-5 py-3 lg:hidden"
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
            <h1 className="gold-heading mx-auto mt-6 max-w-4xl text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              {SERVICE_NAME}
            </h1>
            <p className="mx-auto mt-5 max-w-3xl font-display text-xl font-semibold md:text-2xl">
              {SERVICE_SUBTITLE}
            </p>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Если не хотите платить — пройдите экспресс-аудит, скачайте все бесплатные шаблоны на
              сайте и защищайтесь самостоятельно. Если нужен личный разбор ваших протоколов и
              индивидуальные ходатайства под ваше дело — закажите ручную проверку за 5 000 ₽.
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
                Скачать шаблоны бесплатно
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-14 whitespace-normal px-6 py-4 text-base"
              >
                <a href="#personal">
                  <ShieldCheck />
                  Ручная проверка — 5 000 ₽
                </a>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-primary" />8 процессуальных точек
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-primary" />
                Все шаблоны ходатайств — бесплатно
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
                href="https://cdep.ru"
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
                  title: "Все шаблоны бесплатно",
                  text: "Ходатайства с вашими данными, правовыми основаниями и обстоятельствами. Предпросмотр и файлы DOC / TXT без оплаты.",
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

        <section id="trust" className="section-band border-b border-border">
          <div className="section-inner max-w-4xl">
            <div className="section-kicker">ЛИЧНАЯ ПРАКТИКА И СУДЕБНЫЙ ОПЫТ</div>
            <h2>Почему мне можно доверять: личный опыт вместо конвейерных автоюристов</h2>

            <div className="mt-8 rounded-2xl border border-[#D4AF37]/30 bg-card/60 p-6 text-left backdrop-blur-sm md:p-8">
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                <p className="text-foreground">
                  Меня зовут <strong className="text-primary">Александр</strong>. Я сам прошёл
                  через все круги оформления и судов по ч. 1 ст. 12.26 КоАП РФ — от остановки
                  инспекторами ДПС и провокаций при оформлении отказа до изучения многотомных
                  материалов дела, поминутной расшифровки аудиозаписей, допросов сотрудников в
                  мировом суде и подготовки жалобы в районный суд.
                </p>
                <p>
                  Пройдя этот путь лично, я увидел, как работают 90% платных «автоюристов»: они
                  берут от 40 000 до 80 000 ₽ на старте, обещают «гарантию возврата прав», а в суд
                  приносят шаблонную бумажку на две страницы, даже не прослушав записи с
                  регистратора и не сверив время в протоколах.
                </p>
                <p>
                  Этот сервис я создал как честный инструмент для тех, кто попал в такую же
                  ситуацию. Вы можете бесплатно проверить свои протоколы и скачать все шаблоны
                  ходатайств, чтобы сделать всё сами. А если хотите, чтобы я лично вычитал каждую
                  строчку вашего дела и сам подготовил индивидуальные ходатайства под ваши
                  нарушения — стоимость работы фиксированная:{" "}
                  <strong className="text-primary">5 000 ₽</strong>.
                </p>
              </div>

              <div className="mt-8 grid gap-4 border-t border-border pt-6 md:grid-cols-3">
                <div className="rounded-xl border border-border bg-background/50 p-4">
                  <UserCheck className="size-6 text-primary" />
                  <h3 className="mt-3 text-base font-bold text-foreground">Знаю кухню изнутри</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Личный опыт судебных заседаний, допросов ИДПС и врачей, поминутного
                    стенографирования записей.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-background/50 p-4">
                  <SearchCheck className="size-6 text-primary" />
                  <h3 className="mt-3 text-base font-bold text-foreground">Вычитка каждой строки</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Проверяю то, что пропускают потоковые юристы: секунды в протоколах, полномочия
                    понятых, порядок разъяснения прав.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-background/50 p-4">
                  <Handshake className="size-6 text-primary" />
                  <h3 className="mt-3 text-base font-bold text-foreground">Честная модель</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Все шаблоны на сайте бесплатны; 5 000 ₽ стоит только мой личный аудит и
                    составление индивидуальных документов под ваше дело.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ExpressAudit onDocument={openDocument} />
        <DocumentBuilder selection={selection} expanded={expanded} onExpandedChange={setExpanded} />
        <LegalIntake />
        <LegalFAQ />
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
            {SERVICE_NAME} · {SERVICE_SUBTITLE}
          </p>
        </div>
      </footer>
    </div>
  );
}
