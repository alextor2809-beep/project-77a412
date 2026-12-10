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
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const OWNER_TELEGRAM_URL = "https://t.me";
const SBP_PHONE = "+79112824832";
const SBP_BANK = "Т-Банк";
const SBP_RECIPIENT = "Кирилл Ф.";

export function IntakeForm({ kind = "review" }: { kind?: "review" | "package" }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(SBP_PHONE);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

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
    const title = "РУЧНАЯ ПРОВЕРКА ПРОТОКОЛОВ И СОСТАВЛЕНИЕ ХОДАТАЙСТВ — 5 000 ₽";

    try {
      const payload = new FormData();
      payload.append("orderId", orderId);
      payload.append("title", title);
      payload.append("contact", cleanContact);
      payload.append("comment", comment.trim());
      for (const item of files) {
        payload.append("files", item);
      }

            const workerUrl = ["https://", "koap.", "alextor2809.", "workers.dev", "/api/telegram"].join("");
      const res = await fetch(workerUrl, {

        method: "POST",
        body: payload,
      });

      if (!res.ok) {
        throw new Error("Ошибка отправки");
      }

      setReceipt(orderId);
    } catch {
      setError(
        "Не удалось отправить заявку автоматически. Пожалуйста, напишите напрямую в Telegram по кнопке ниже — заявка дойдёт мгновенно.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (receipt) {
    return (
      <div className="rounded-xl border border-primary/40 bg-card/60 p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h3 className="mt-4 text-xl font-bold">Документы по заявке #{receipt} получены</h3>
        <p className="mt-2 text-muted-foreground">
          Материалы переданы автору сервиса. Чтобы я приступил к вычитке ваших протоколов и
          составлению индивидуальных ходатайств, выполните Шаг 2:
        </p>

        <div className="mt-5 rounded-xl border border-[#D4AF37]/50 bg-background/80 p-5 text-left">
          <div className="text-sm font-bold uppercase tracking-wide text-primary">
            Шаг 2: Оплата ручного разбора и подготовки документов — 5 000 ₽
          </div>
          <div className="mt-3 space-y-1.5 text-sm">
            <div>
              <span className="text-muted-foreground">Перевод по СБП на номер:</span>{" "}
              <strong className="text-base text-foreground">{SBP_PHONE}</strong>
            </div>
            <div>
              <span className="text-muted-foreground">Банк получателя:</span>{" "}
              <strong className="text-foreground">{SBP_BANK}</strong>
            </div>
            <div>
              <span className="text-muted-foreground">Получатель:</span>{" "}
              <strong className="text-foreground">{SBP_RECIPIENT}</strong>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={copyPhone}
            className="mt-4 gap-2 border-primary/50"
          >
            {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
            {copied ? "Номер скопирован ✓" : `Скопировать номер ${SBP_PHONE}`}
          </Button>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            В комментарии к переводу укажите <strong>только номер заявки #{receipt}</strong> (не
            пишите слова про суд или права). После оплаты отправьте чек мне в Telegram по кнопке
            ниже — я подтверждаю получение, высылаю официальный чек самозанятого и беру ваше дело в
            работу (срок разбора и подготовки документов — до 24 часов).
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild className="gap-2 font-semibold">
            <a href={OWNER_TELEGRAM_URL} target="_blank" rel="noreferrer">
              Отправить чек об оплате в Telegram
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
        Что произошло и что нужно проверить
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          placeholder="Кратко опишите обстоятельства (дата протокола, была ли видео/аудиозапись, на какой стадии дело)"
          className="mt-2 md:text-base"
        />
      </label>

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
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-primary"
        />
        <span>
          Согласен на сохранение контакта и материалов дела для обработки заявки. Не прикладывайте
          лишние персональные данные третьих лиц.
        </span>
      </label>

      {error && (
        <div
          role="alert"
          className="space-y-3 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
        >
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
        {busy ? "Отправляем материалы…" : "Отправить на ручную проверку — 5 000 ₽"}
      </Button>

      <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <LockKeyhole className="size-4 shrink-0 text-primary" />
        Контакт и файлы передаются напрямую автору сервиса и не видны третьим лицам
      </p>
    </form>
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
          дела, я лично вычитываю каждый лист ваших протоколов, анализирую записи и готовлю
          индивидуальные ходатайства под ваше дело.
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
              Составление индивидуальных ходатайств и письменных объяснений лично мной под
              выявленные нарушения в вашем деле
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
