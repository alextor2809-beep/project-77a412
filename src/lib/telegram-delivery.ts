import { REVIEW_PRICE, SERVICE_NAME } from "./site-content";

export const TELEGRAM_GATEWAY_URL = "https://connector-gateway.lovable.dev/telegram";
export const TELEGRAM_CHAT_ID = "774521965";
export type DeliveryInput = { id: string; kind: "review" | "package"; name: string; contact: string; comment: string; protocolDate: string; stage: string };
export type TelegramCredentials = { gatewayKey: string; connectionKey: string };
export type TelegramResult = { ok?: boolean; description?: string; result?: { message_id?: number } };

export function intakeMessage(input: DeliveryInput, files: File[]) {
  const stage = { "not-set": "Суд ещё не назначен", magistrate: "Мировой суд", district: "Районный суд" }[input.stage] ?? input.stage;
  return `${SERVICE_NAME}\n${input.kind === "review" ? `Заявка на ручную проверку ${REVIEW_PRICE.toLocaleString("ru-RU")} ₽` : "Заявка на расширенный пакет 1 490 ₽ (не оплата)"}\nНомер: ${input.id}\nИмя: ${input.name}\nКонтакт: ${input.contact}\nДата протокола: ${input.protocolDate || "не указана"}\nЭтап: ${stage}\n\nОписание ситуации:\n${input.comment || "не указано"}\n\nФайлы (${files.length}):\n${files.length ? files.map((file, i) => `${i + 1}. ${file.name}`).join("\n") : "без файлов"}`;
}

async function telegramCall(method: "sendMessage" | "sendDocument", body: FormData | string, credentials: TelegramCredentials, request: typeof fetch) {
  const headers: Record<string, string> = { Authorization: `Bearer ${credentials.gatewayKey}`, "X-Connection-Api-Key": credentials.connectionKey };
  if (typeof body === "string") headers["Content-Type"] = "application/json";
  // With FormData, fetch generates the multipart boundary; never set Content-Type manually.
  const response = await request(`${TELEGRAM_GATEWAY_URL}/${method}`, { method: "POST", headers, body });
  const raw = await response.text();
  if (!response.ok) {
    console.error(`Telegram ${method} failed [${response.status}]: ${raw}`);
    throw new Error(`Telegram [${response.status}]: ${raw}`);
  }
  let result: TelegramResult;
  try { result = JSON.parse(raw) as TelegramResult; } catch { throw new Error("Telegram вернул некорректный ответ."); }
  if (!result.ok || !result.result?.message_id) {
    console.error(`Telegram ${method} failed [${response.status}]: ${raw}`);
    throw new Error(`Telegram [${response.status}]: ${result.description || raw}`);
  }
  return result.result.message_id;
}

export async function deliverIntake(input: DeliveryInput, files: File[], credentials: TelegramCredentials, request: typeof fetch = fetch) {
  if (!credentials.gatewayKey || !credentials.connectionKey) throw new Error("Отправка в Telegram пока не настроена.");
  const message = intakeMessage(input, files);
  let sentFiles = 0;
  try {
    // Send all text first (Telegram allows 4096 characters), then every file in order.
    for (let offset = 0; offset < message.length; offset += 3500) {
      await telegramCall("sendMessage", JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message.slice(offset, offset + 3500) }), credentials, request);
    }
    for (const file of files) {
      const body = new FormData();
      body.set("chat_id", TELEGRAM_CHAT_ID);
      body.set("caption", `Заявка ${input.id} · ${file.name}`.slice(0, 1000));
      body.set("document", file, file.name);
      await telegramCall("sendDocument", body, credentials, request);
      sentFiles += 1;
    }
    return { delivered: true, sentFiles, deliveryError: "" };
  } catch (error) {
    return { delivered: false, sentFiles, deliveryError: error instanceof Error ? error.message : "Не удалось доставить заявку в Telegram." };
  }
}