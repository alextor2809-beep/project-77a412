import { z } from "zod";
export const MAX_FILE_SIZE = 10 * 1024 * 1024;
export const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
export const intakeSchema = z.object({
  kind: z.enum(["review", "package"]),
  contact: z.string().trim().min(5, "Укажите Telegram или телефон").max(150),
  comment: z.string().trim().max(5000),
  consent: z.literal("yes"),
  website: z.literal(""),
});
export function validateFile(file: { size: number; type: string }) {
  return file.size > 0 && file.size <= MAX_FILE_SIZE && FILE_TYPES.includes(file.type);
}
