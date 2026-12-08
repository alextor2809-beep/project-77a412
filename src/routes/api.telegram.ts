import { createFileRoute } from "@tanstack/react-router";

const BOT_TOKEN = "9133481823:AAHcO7i8kzDfPU_6-rQF4r49S3HjNRqROwA";
const CHAT_ID = "774521965";

export const Route = createFileRoute("/api/telegram")({
  server: {
    handlers: {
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

          const sendMessageUrl = "https://telegram.org" + BOT_TOKEN + "/sendMessage";
          const msgRes = await fetch(sendMessageUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: CHAT_ID, text }),
          });

          if (!msgRes.ok) {
            const errText = await msgRes.text();
            return new Response(JSON.stringify({ ok: false, error: errText }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          const sendDocumentUrl = "https://telegram.org" + BOT_TOKEN + "/sendDocument";
          for (const file of files) {
            if (file && file.size > 0) {
              const tgFile = new FormData();
              tgFile.append("chat_id", CHAT_ID);
              tgFile.append("document", file, file.name);
              tgFile.append("caption", `Файл к заявке #${orderId} от ${contact}`);

              await fetch(sendDocumentUrl, {
                method: "POST",
                body: tgFile,
              });
            }
          }

          return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (err) {
          return new Response(
            JSON.stringify({ ok: false, error: err instanceof Error ? err.message : "Error" }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" },
            },
          );
        }
      },
    },
  },
});
