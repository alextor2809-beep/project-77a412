import * as React from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { CalendarIcon, CheckCircle2, ExternalLink, FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const MAX_FILES = 15;
const TELEGRAM_CHAT_URL = "https://t.me/audit1226_expert";

type CaseStage = "not_scheduled" | "magistrate" | "district";

export function AuditForm() {
  const [contact, setContact] = React.useState("");
  const [protocolDate, setProtocolDate] = React.useState<Date | undefined>();
  const [dateOpen, setDateOpen] = React.useState(false);
  const [stage, setStage] = React.useState<CaseStage | "">("");
  const [details, setDetails] = React.useState("");
  const [files, setFiles] = React.useState<File[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFilesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    if (selected.length === 0) return;

    const combined = [...files, ...selected];
    if (combined.length > MAX_FILES) {
      setError(`Можно прикрепить не более ${MAX_FILES} файлов. Лишние файлы не добавлены.`);
      setFiles(combined.slice(0, MAX_FILES));
    } else {
      setError(null);
      setFiles(combined);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!contact.trim()) {
      setError("Укажите ваше имя или ник в Telegram для связи.");
      return;
    }
    if (!protocolDate) {
      setError("Выберите дату составления протокола.");
      return;
    }
    if (!stage) {
      setError("Укажите текущий этап рассмотрения дела.");
      return;
    }
    if (!details.trim()) {
      setError("Кратко опишите ситуацию (понятые, видео, продувка).");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="audit-form" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-5">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-primary">
          Пре-скрининг
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Отправить досье на проверку
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
          Заполните базовые данные по делу и прикрепите фотографии протоколов. После отправки вы
          сможете сразу перейти в Telegram-чат для передачи оригиналов и видео.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="gloss-panel mt-8 space-y-6 rounded-lg border border-border p-6 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-input" className="text-base font-semibold text-foreground">
                Имя или ник в Telegram
              </Label>
              <Input
                id="contact-input"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@username или Алексей"
                className="h-12 bg-background px-4 text-base md:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="form-protocol-date" className="text-base font-semibold text-foreground">
                Дата протокола
              </Label>
              <Popover open={dateOpen} onOpenChange={setDateOpen}>
                <PopoverTrigger asChild>
                  <Button
                    id="form-protocol-date"
                    type="button"
                    variant="outline"
                    className={cn(
                      "h-12 w-full justify-center border-input bg-background px-4 text-center text-base font-medium text-foreground hover:border-primary",
                      !protocolDate && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2.5 h-5 w-5 text-primary" />
                    {protocolDate
                      ? format(protocolDate, "dd.MM.yyyy")
                      : "Выберите дату протокола"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={protocolDate}
                    onSelect={(date) => {
                      setProtocolDate(date);
                      setDateOpen(false);
                    }}
                    disabled={(date) => date > new Date()}
                    locale={ru}
                    className="pointer-events-auto p-3"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="case-stage" className="text-base font-semibold text-foreground">
              Текущий этап
            </Label>
            <Select value={stage} onValueChange={(v) => setStage(v as CaseStage)}>
              <SelectTrigger id="case-stage" className="h-12 justify-center bg-background px-4 text-base">
                <SelectValue placeholder="Выберите стадию дела" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="not_scheduled" className="text-base">
                  Суд ещё не назначен
                </SelectItem>
                <SelectItem value="magistrate" className="text-base">
                  Мировой суд
                </SelectItem>
                <SelectItem value="district" className="text-base">
                  Районный суд
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="case-details" className="text-base font-semibold text-foreground">
              Краткое описание ситуации
            </Label>
            <Textarea
              id="case-details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Были ли понятые или видеозапись, дули ли в трубку на месте, заявлялись ли ходатайства..."
              className="bg-background p-4 text-base md:text-base"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
              <Label htmlFor="file-upload" className="text-base font-semibold text-foreground">
                Материалы дела (фото / PDF)
              </Label>
              <span className="font-mono text-base font-medium text-muted-foreground">
                {files.length} / {MAX_FILES} файлов
              </span>
            </div>

            <input
              ref={fileInputRef}
              id="file-upload"
              type="file"
              multiple
              accept="image/*,.pdf"
              onChange={handleFilesChange}
              className="hidden"
            />

            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={files.length >= MAX_FILES}
              className="h-14 w-full border-2 border-dashed border-input bg-background text-base font-semibold text-foreground hover:border-primary hover:bg-accent/40"
            >
              <Upload className="mr-2.5 h-5 w-5 text-primary" />
              Загрузить фото или PDF (до {MAX_FILES} файлов)
            </Button>

            {files.length > 0 && (
              <ul className="grid gap-2 sm:grid-cols-2">
                {files.map((file, index) => (
                  <li
                    key={`${file.name}-${index}`}
                    className="flex items-center justify-center gap-2 rounded-md border border-border bg-background px-3.5 py-2.5 text-base"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FileText className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate">{file.name}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      aria-label={`Удалить ${file.name}`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {error && (
            <p role="alert" className="text-base font-semibold text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="btn-cta h-13 w-full px-8 text-base font-bold sm:w-auto">
            Отправить на проверку
          </Button>
        </form>
      </div>

      <Dialog open={submitted} onOpenChange={setSubmitted}>
        <DialogContent className="gloss-panel border-border sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <DialogTitle className="text-2xl font-bold">Заявка принята</DialogTitle>
            <DialogDescription className="text-base leading-relaxed text-muted-foreground">
              Анкета по протоколу от{" "}
              <span className="font-mono text-foreground">
                {protocolDate ? format(protocolDate, "dd.MM.yyyy") : "—"}
              </span>{" "}
              сформирована. Перейдите в Telegram-чат с автором, чтобы подтвердить передачу
              материалов и получить реквизиты на аудит.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 flex flex-col gap-2">
            <Button asChild size="lg" className="btn-cta h-12 w-full text-base font-bold">
              <a href={TELEGRAM_CHAT_URL} target="_blank" rel="noopener noreferrer">
                Перейти в Telegram-чат с автором
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setSubmitted(false)}
              className="h-11 w-full text-base text-muted-foreground"
            >
              Закрыть
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}