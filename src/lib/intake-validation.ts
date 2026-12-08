import { z } from "zod";
export const MAX_FILE_SIZE = 10 * 1024 * 1024;
export const MAX_FILES = 15;
export const MAX_TOTAL_SIZE = 50 * 1024 * 1024;
export const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "audio/mpeg", "audio/mp4", "audio/x-m4a", "audio/wav", "audio/x-wav", "audio/ogg", "audio/webm", "video/mp4", "video/webm", "video/quicktime"];
export const intakeSchema = z.object({
  kind: z.enum(["review", "package"]),
  name: z.string().trim().min(1, "Укажите имя").max(150),
  contact: z.string().trim().min(5, "Укажите Telegram или телефон").max(150),
  comment: z.string().trim().max(5000),
  protocolDate: z.string().refine((date) => date === "" || (/^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date), "Проверьте дату протокола"),
  stage: z.enum(["not-set", "magistrate", "district"]),
  consent: z.literal("yes"),
  website: z.literal(""),
});
export function validateFile(file: { size: number; type: string }) {
  return file.size > 0 && file.size <= MAX_FILE_SIZE && FILE_TYPES.includes(file.type);
}
export function validateFiles(files: { size: number; type: string }[]) {
  if (files.length > MAX_FILES) return "Можно прикрепить не более 15 файлов.";
  if (files.some((file) => !validateFile(file))) return "Допустимы фото, PDF, аудио и видео до 10 МБ каждый.";
  if (files.reduce((sum, file) => sum + file.size, 0) > MAX_TOTAL_SIZE) return "Общий размер файлов не должен превышать 50 МБ.";
  return "";
}
