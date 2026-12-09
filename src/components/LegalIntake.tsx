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

      const res = await fetch("/api/telegram", {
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
          Личный разбор протоколов, аудио/видеозаписей и подготовка индивидуальных ходатайств по КоАП РФ.
        </p>
        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            Форма отправки файлов и обращения к автору сервиса доступна в исходном компоненте.
          </p>
        </div>
      </div>
    </section>
  );
}
