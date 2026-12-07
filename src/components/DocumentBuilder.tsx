import { useEffect, useState } from "react";
import { Copy, Download, FileText, LockKeyhole, Check, Eye, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PackageDialog } from "./LegalIntake";
import {
  TEMPLATES,
  EMPTY_FIELDS,
  buildDocument,
  documentBlob,
  downloadBlob,
  isFreeTemplate,
  type DocumentFields,
} from "@/lib/legal-documents";
export type BuilderSelection = { id: number; circumstances: string; version: number };
export function DocumentBuilder({
  selection,
  expanded,
  onExpandedChange,
}: {
  selection: BuilderSelection;
  expanded: boolean;
  onExpandedChange: (open: boolean) => void;
}) {
  const [template, setTemplate] = useState(0);
  const [fields, setFields] = useState<DocumentFields>(EMPTY_FIELDS);
  const [date, setDate] = useState("[дата подачи]");
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [packageOpen, setPackageOpen] = useState(false);
  useEffect(() => {
    setDate(new Date().toLocaleDateString("ru-RU"));
  }, []);
  useEffect(() => {
    setTemplate(selection.id);
    if (selection.circumstances)
      setFields((prev) => ({ ...prev, circumstances: selection.circumstances }));
  }, [selection]);
  const free = isFreeTemplate(template);
  const text = buildDocument(template, fields, date);
  const demo = `ДЕМО-ВЕРСИЯ — НЕ ДЛЯ ПОДАЧИ В СУД\n\n${text.split("\n").slice(0, 14).join("\n")}\n\n[Окончание документа доступно в расширенном пакете]\n\nШаблон стенограммы:\nТаймкод | Участник | Дословная реплика | Примечание`;
  const displayText = free ? text : demo;
  async function copy() {
    try {
      await navigator.clipboard.writeText(displayText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setMessage("Не удалось скопировать. Выделите текст в предпросмотре или скачайте TXT.");
    }
  }
  function download(format: "doc" | "txt") {
    if (free && (!fields.court.trim() || !fields.name.trim() || !fields.address.trim())) {
      setMessage("Для готового документа заполните суд, ФИО и адрес регистрации.");
      return;
    }
    setMessage("");
    downloadBlob(
      documentBlob(displayText, format),
      `${free ? "hodataistvo" : "demo"}-${template + 1}.${format}`,
    );
  }
  const fieldLabels: {
    key: keyof DocumentFields;
    label: string;
    placeholder: string;
    required?: boolean;
    type?: string;
  }[] = [
    {
      key: "court",
      label: "Наименование суда",
      placeholder: "Мировому судье судебного участка № …",
      required: true,
    },
    { key: "caseNumber", label: "Номер дела, если известен", placeholder: "5-…/2026" },
    { key: "name", label: "ФИО заявителя", placeholder: "Иванов Иван Иванович", required: true },
    {
      key: "address",
      label: "Адрес регистрации",
      placeholder: "Город, улица, дом, квартира",
      required: true,
    },
    { key: "phone", label: "Телефон", placeholder: "+7 …", type: "tel" },
    { key: "protocolDate", label: "Дата протокола об АПН", placeholder: "", type: "date" },
    { key: "inspector", label: "ФИО и должность инспектора", placeholder: "Инспектор ДПС …" },
  ];
  const workspace = (
    <div className="builder-grid grid gap-8 lg:grid-cols-2">
      <div className="min-w-0">
        <label className="block text-sm font-semibold">Тип процессуального документа</label>
        <div className="relative mt-3">
          <select
            aria-label="Тип процессуального документа"
            value={template}
            onChange={(e) => {
              setTemplate(Number(e.target.value));
              setMessage("");
            }}
            className="template-select w-full appearance-none rounded-md border border-input bg-card py-4 pl-4 pr-10 text-base"
          >
            {TEMPLATES.map((t, i) => (
              <option key={i} value={i}>
                {i + 1}. {t.title} — {t.free ? "бесплатно" : "пакет"}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-4 size-5 text-primary" />
        </div>
        <p className="mt-3 text-sm text-primary">
          {TEMPLATES[template]?.law} · {free ? "Бесплатный документ" : "Расширенный пакет"}
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {fieldLabels.map((f) => (
            <label
              key={f.key}
              className={`block text-sm font-medium ${f.key === "court" || f.key === "inspector" ? "sm:col-span-2" : ""}`}
            >
              {f.label}
              {f.required && <span className="text-amber"> *</span>}
              <Input
                aria-label={f.label}
                value={fields[f.key]}
                placeholder={f.placeholder}
                type={f.type || "text"}
                maxLength={500}
                className="mt-2 h-12 md:text-base"
                onChange={(e) => setFields((prev) => ({ ...prev, [f.key]: e.target.value }))}
              />
            </label>
          ))}
        </div>
        <label className="mt-5 block text-sm font-medium">
          Конкретные обстоятельства и доказательства
          <Textarea
            aria-label="Конкретные обстоятельства и доказательства"
            value={fields.circumstances}
            maxLength={10000}
            onChange={(e) => setFields((prev) => ({ ...prev, circumstances: e.target.value }))}
            rows={5}
            placeholder="Факты, таймкоды записи, противоречия, ФИО свидетелей и вопросы к ним"
            className="mt-2 md:text-base"
          />
        </label>
        <p className="mt-4 text-sm text-muted-foreground">
          Данные для документов не отправляются на сервер. Перед подачей проверьте факты, приложения
          и актуальную редакцию закона.
        </p>
      </div>
      <div className="min-w-0">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <Eye className="size-4 text-primary" />
            {free ? "Предпросмотр документа" : "Предпросмотр демо"}
          </span>
          <span className="font-mono text-sm text-muted-foreground">
            {free ? "DOC / TXT" : "DEMO"}
          </span>
        </div>
        <div className="document-paper max-h-[640px] overflow-y-auto rounded-md p-5 md:p-8">
          <pre className="whitespace-pre-wrap break-words font-serif text-base leading-relaxed">
            {displayText}
          </pre>
        </div>
        {!free && (
          <div className="mt-5 border-y border-border py-5">
            <LockKeyhole className="mx-auto size-6 text-amber" />
            <h3 className="mt-3 text-lg font-semibold">Полный пакет — 1 490 ₽</h3>
            <p className="mt-2 text-base text-muted-foreground">
              5 документов + шаблон стенограммы. Полный текст трёх расширенных документов доступен
              после оформления доступа.
            </p>
            <Button
              onClick={() => setPackageOpen(true)}
              className="mt-4 h-12 bg-amber text-amber-foreground hover:bg-amber/90"
            >
              Оформить доступ
              <ArrowIcon />
            </Button>
          </div>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => download("doc")}
            className="h-auto min-h-12 whitespace-normal py-3 text-base"
          >
            <Download />
            {free ? "Скачать .doc бесплатно" : "Получить демо-версию .doc"}
          </Button>
          <Button onClick={() => download("txt")} variant="outline" className="h-12 text-base">
            <Download />
            .txt
          </Button>
          <Button onClick={copy} variant="outline" className="h-12 text-base">
            {copied ? <Check /> : <Copy />}
            {copied ? "Скопировано" : free ? "Скопировать текст" : "Скопировать демо"}
          </Button>
        </div>
        {message && (
          <p role="alert" className="mt-4 text-amber">
            {message}
          </p>
        )}
      </div>
    </div>
  );
  return (
    <>
      <section id="builder" className="section-band border-t border-border">
        <div className="section-inner">
          <div className="section-kicker">02 / ПОДГОТОВКА ДОКУМЕНТОВ</div>
          <h2>Конструктор процессуальных документов</h2>
          <p className="section-intro">
            Ваши обстоятельства — вместо универсальных обещаний. Два базовых ходатайства бесплатно.
          </p>
          <div className="mt-9">{!expanded && workspace}</div>
        </div>
      </section>
      <Dialog open={expanded} onOpenChange={onExpandedChange}>
        <DialogContent className="max-h-[94dvh] max-w-6xl overflow-y-auto">
          <DialogTitle className="text-xl">Конструктор процессуальных документов</DialogTitle>
          <DialogDescription className="text-base">
            Выберите ходатайство и заполните ваши данные.
          </DialogDescription>
          {expanded && workspace}
        </DialogContent>
      </Dialog>
      <PackageDialog open={packageOpen} onOpenChange={setPackageOpen} />
    </>
  );
}
function ArrowIcon() {
  return <FileText className="size-4" />;
}
