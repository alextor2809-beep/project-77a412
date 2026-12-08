import { createServerFileRoute } from "@tanstack/react-start/server";

const BOT_TOKEN = "9133481823:AAHcO7i8kzDfPU_6-rQF4r49S3HjNRqROwA";
const CHAT_ID = "774521965";

export const ServerRoute = createServerFileRoute("/api/telegram").methods({
  POST: async ({ request }) => {
    try {
      const formData = await request.formData();
      const contact = String(formData.get("contact") || "");
      const comment = String(formData.get("comment") || "");
      const orderId = String(formData.get("orderId") || "");
      const title = String(formData.get("title") || "");
      const files = formData.getAll("files") as File[];

      const text = [
        `⚖️ НОВАЯ ЗАЯВКА #${orderId}`,
        `📌 Услуга: ${title}`,
        `📞 Контакт: ${contact}`,
        `📝 Описание: ${comment || "Не указано"}`,
        `📎 Прикреплено файлов: ${files.length}`,
      ].join("\n");

      const msgRes = await fetch(`https://telegram.org{BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text }),
      });

      if (!msgRes.ok) {
        return new Response(JSON.stringify({ ok: false, error: "Telegram API error" }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }

      for (const file of files) {
        if (file && file.size > 0) {
          const tgFile = new FormData();
          tgFile.append("chat_id", CHAT_ID);
          tgFile.append("document", file, file.name);
          tgFile.append("caption", `Файл к заявке #${orderId} от ${contact}`);

          await fetch(`https://telegram.org{BOT_TOKEN}/sendDocument`, {
            method: "POST",
            body: tgFile,
          });
        }
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch {
      return new Response(JSON.stringify({ ok: false }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
