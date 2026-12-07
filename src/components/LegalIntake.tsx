import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Upload, Send, Loader2, X, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { submitIntake } from "@/lib/intake.functions";
import { validateFile } from "@/lib/intake-validation";
export function IntakeForm({ kind }: { kind: "review" | "package" }) {
  const send = useServerFn(submitIntake);
  const fileInput = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    form.set("kind", kind);
    if (file) form.set("file", file);
    try {
      const result = await send({ data: form });
      setReceipt(result.id.slice(0, 8));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось отправить заявку. Попробуйте снова.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (receipt)
    return (
      <div className="py-8" role="status">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h3 className="mt-5 text-xl font-semibold">Заявка сохранена</h3>
        <p className="mt-3 text-muted-foreground">
          Номер: {receipt}.{" "}
          {kind === "package"
            ? "Это заявка на доступ, не оплата. Деньги не списаны, пакет пока не открыт."
            : "Материалы сохранены в закрытом хранилище. Уведомление практику в Telegram ещё не подключено."}
        </p>
        <Button
          className="mt-5"
          variant="outline"
          onClick={() => {
            setReceipt("");
            setFile(null);
          }}
        >
          Новая заявка
        </Button>
      </div>
    );
  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block text-sm font-medium">
        Telegram или телефон <span className="text-amber">*</span>
        <Input
          name="contact"
          required
          minLength={5}
          maxLength={150}
          placeholder="@username или +7 …"
          className="mt-2 h-12 md:text-base"
        />
      </label>
      <label className="block text-sm font-medium">
        {kind === "review" ? "Что произошло и что нужно проверить" : "Комментарий к заявке"}
        <Textarea
          name="comment"
          maxLength={5000}
          rows={4}
          placeholder="Кратко опишите обстоятельства"
          className="mt-2 md:text-base"
        />
      </label>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      {kind === "review" && (
        <div className="rounded-md border border-dashed border-input p-5">
          <Upload className="mx-auto mb-3 size-7 text-primary" />
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            className="hidden"
            onChange={(e) => {
              const chosen = e.target.files?.[0];
              if (!chosen) return;
              if (!validateFile(chosen)) {
                setError("Выберите JPG, PNG, WebP или PDF до 10 МБ.");
                e.target.value = "";
                return;
              }
              setError("");
              setFile(chosen);
            }}
          />
          <Button type="button" variant="outline" onClick={() => fileInput.current?.click()}>
            Выбрать фото или PDF
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">Один файл до 10 МБ</p>
          {file && (
            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="min-w-0 break-all text-base">{file.name}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                title="Убрать файл"
                aria-label="Убрать файл"
                onClick={() => {
                  setFile(null);
                  if (fileInput.current) fileInput.current.value = "";
                }}
              >
                <X />
              </Button>
            </div>
          )}
        </div>
      )}
      <label className="flex items-start justify-center gap-3 text-sm leading-relaxed">
        <input
          name="consent"
          value="yes"
          type="checkbox"
          required
          className="mt-1 size-5 shrink-0 accent-primary"
        />
        <span>
          Согласен на сохранение контакта и {kind === "review" ? "материалов дела" : "комментария"}{" "}
          для обработки заявки. Не прикладывайте лишние персональные данные третьих лиц.
        </span>
      </label>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={busy}
        className="h-auto min-h-12 w-full whitespace-normal py-3 text-base"
      >
        {busy ? <Loader2 className="animate-spin" /> : <Send />}
        {busy
          ? "Сохраняем…"
          : kind === "review"
            ? "Отправить на личный разбор"
            : "Оставить заявку на доступ"}
      </Button>
      <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <LockKeyhole className="size-4 shrink-0" />
        Контакт и файлы не доступны другим посетителям
      </p>
    </form>
  );
}
export function PackageDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogTitle className="pr-5 text-xl">Расширенный пакет — 1 490 ₽</DialogTitle>
        <DialogDescription className="text-base text-muted-foreground">
          5 документов и шаблон стенограммы. Оплата ещё не подключена: оставьте заявку, чтобы
          согласовать доступ. Автоматического списания нет.
        </DialogDescription>
        <IntakeForm kind="package" />
      </DialogContent>
    </Dialog>
  );
}
export function LegalIntake() {
  return (
    <section id="personal" className="section-band border-t border-border">
      <div className="section-inner max-w-3xl">
        <div className="section-kicker">03 / ЛИЧНЫЙ РАЗБОР</div>
        <h2>Загрузить протокол на разбор практику</h2>
        <p className="section-intro">
          Без посредников. Передайте фото или скан, комментарий и контакт для ручного изучения
          материалов.
        </p>
        <div className="mt-8">
          <IntakeForm kind="review" />
        </div>
      </div>
    </section>
  );
}
