import { useRef, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Upload,
  Send,
  Loader2,
  X,
  LockKeyhole,
  ExternalLink,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const BOT_TOKEN = "9133481823:AAHcO7i8kzDfPU_6-rQF4r49S3HjNRqROwA";
const CHAT_ID = "774521965";
const OWNER_TELEGRAM_URL = "https://t.me";

export function IntakeForm({ kind }: { kind: "review" | "package" }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const cleanContact = contact.trim();
    if (cleanContact.length < 4) {
      setError("Укажите корректный Telegram (@username) или номер телефона.");
      return;
    }
    if (!consent) {
      setError("Подтвердите согласие на обработку материалов заявки.");
      return;
    }

    setBusy(true);
    const orderId = Math.random().toString(36).substring(2, 8).toUpperCase();
    const title =
      kind === "review"
        ? "РУЧНАЯ ПРОВЕРКА ПРОТОКОЛОВ — 5 000 ₽"
        : "ЗАЯВКА НА РАСШИРЕННЫЙ ПАКЕТ — 1 490 ₽";

    const messageText = [
      `⚖️ НОВАЯ ЗАЯВКА #${orderId}`,
      `📌 Услуга: ${title}`,
      `📞 Контакт: ${cleanContact}`,
      `📝 Описание: ${comment.trim() || "Не указано"}`,
      `📎 Прикреплено файлов: ${files.length}`,
    ].join("\n");

    try {
      const msgRes = await fetch(`https://telegram.org{BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: messageText,
        }),
      });

      if (!msgRes.ok) {
        throw new Error("Не удалось доставить сообщение через API Telegram.");
      }

      for (const item of files) {
        const formData = new FormData();
        formData.append("chat_id", CHAT_ID);
        formData.append("document", item);
        formData.append("caption", `Файл к заявке #${orderId} от ${cleanContact}`);

        await fetch(`https://telegram.org{BOT_TOKEN}/sendDocument`, {
          method: "POST",
          body: formData,
        });
      }

      setReceipt(orderId);
    } catch {
      setError(
        "Прямая отправка с устройства ограничена сетью. Пожалуйста, напишите напрямую в Telegram по кнопке ниже — заявка дойдёт мгновенно.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (receipt) {
    return (
      <div className="rounded-xl border border-primary/40 bg-card/60 p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h3 className="mt-4 text-xl font-bold">Заявка #{receipt} отправлена</h3>
        <p className="mt-3 text-muted-foreground">
          {kind === "package"
            ? "Заявка на расширенный пакет (1 490 ₽) передана. Я свяжусь с вами по указанному контакту."
            : "Ваши данные и материалы переданы на ручную проверку (5 000 ₽). Я изучу документы и свяжусь с вами в ближайшее время."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild className="gap-2">
            <a href={OWNER_TELEGRAM_URL} target="_blank" rel="noreferrer">
              Написать напрямую в Telegram
              <ExternalLink className="size-4" />
            </a>
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setReceipt("");
              setFiles([]);
              setComment("");
            }}
          >
            Отправить ещё одну заявку
          </Button>
        </div>
      </div>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-5 text-left">
      <label className="block text-sm font-medium">
        Ваш Telegram или телефон <span className="text-primary">*</span>
        <Input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          required
          placeholder="@username или +7 900 000-00-00"
          className="mt-2 h-12 md:text-base"
        />
      </label>

      <label className="block text-sm font-medium">
        {kind === "review" ? "Что произошло и что нужно проверить" : "Комментарий к заявке"}
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          placeholder="Кратко опишите обстоятельства (дата протокола, была ли видео/аудиозапись, на какой стадии дело)"
          className="mt-2 md:text-base"
        />
      </label>

      {kind === "review" && (
        <div className="rounded-xl border border-dashed border-primary/40 bg-background/40 p-5 text-center">
          <Upload className="mx-auto mb-3 size-7 text-primary" />
          <input
            ref={fileInput}
            type="file"
            multiple
            accept="image/*,application/pdf,audio/*,.doc,.docx"
            className="hidden"
            onChange={(e) => {
              const selected = Array.from(e.target.files || []);
              if (!selected.length) return;
              const valid = selected.filter((f) => f.size <= 20 * 1024 * 1024);
              if (valid.length < selected.length) {
                setError("Некоторые файлы превышают 20 МБ и не были добавлены.");
              } else {
                setError("");
              }
              setFiles((prev) => [...prev, ...valid]);
              e.target.value = "";
            }}
          />
          <Button type="button" variant="outline" onClick={() => fileInput.current?.click()}>
            Выбрать фото, PDF или аудиозапись
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">
            Можно прикрепить несколько файлов до 20 МБ каждый (необязательно)
          </p>

          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm"
                >
                  <span className="truncate pr-2">{item.name}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-7 shrink-0"
                    aria-label="Убрать файл"
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-primary"
        />
        <span>
          Согласен на сохранение контакта и {kind === "review" ? "материалов дела" : "комментария"}{" "}
          для обработки заявки. Не прикладывайте лишние персональные данные третьих лиц.
        </span>
      </label>

      {error && (
        <div role="alert" className="space-y-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          <p>{error}</p>
          <Button asChild size="sm" variant="outline" className="gap-2 text-foreground">
            <a href={OWNER_TELEGRAM_URL} target="_blank" rel="noreferrer">
              Написать напрямую в Telegram (@BestRocket)
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      )}

      <Button
        type="submit"
        disabled={busy}
        className="h-auto min-h-14 w-full whitespace-normal py-4 text-base font-bold"
      >
        {busy ? <Loader2 className="animate-spin" /> : <Send />}
        {busy
          ? "Отправляем материалы…"
          : kind === "review"
            ? "Отправить на ручную проверку — 5 000 ₽"
            : "Оставить заявку на доступ — 1 490 ₽"}
      </Button>

      <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <LockKeyhole className="size-4 shrink-0 text-primary" />
        Контакт и файлы передаются напрямую автору сервиса и не видны третьим лицам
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
          Полный доступ к 5 процессуальным документам и шаблону стенограммы. Оставьте контакт для
          получения доступа.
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
        <div className="section-kicker">03 / ПЕРСОНАЛЬНЫЙ АУДИТ БЕЗ ПОСРЕДНИКОВ</div>
        <h2>
          Ручная проверка протоколов автором сервиса —{" "}
          <span className="text-primary">5 000 ₽</span>
        </h2>
        <p className="section-intro">
          Вместо конвейерных «автоюристов», которые берут 50 000 ₽ и даже не открывают материалы
          дела, я лично вычитываю каждый лист ваших протоколов и анализирую записи на ошибки
          инспекторов.
        </p>

        <div className="mt-6 grid gap-3 rounded-xl border border-primary/25 bg-card/50 p-5 text-left text-sm">
          <div className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              Сверка всех протоколов (отстранение, направление на МОСО, акт, протокол АПН) на
              нестыковки во времени и процедуре
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              Анализ вашей аудио- или видеозаписи общения с инспекторами на предмет провокации и
              нарушений регламента
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              Письменный разбор всех найденных зацепок со ссылками на нормы КоАП РФ и пошаговый план
              действий в суде
            </span>
          </div>
        </div>

        <div className="mt-8">
          <IntakeForm kind="review" />
        </div>
      </div>
    </section>
  );
}
