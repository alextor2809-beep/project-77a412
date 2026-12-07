import { createServerFn } from "@tanstack/react-start";
import { intakeSchema, validateFile } from "./intake-validation";

// Deliberately public, write-only intake. Never returns contact data or file URLs.
export const submitIntake = createServerFn({ method: "POST" })
  .inputValidator((input: FormData) => {
    if (!(input instanceof FormData)) throw new Error("Некорректная форма");
    return input;
  })
  .handler(async ({ data }) => {
    const parsed = intakeSchema.safeParse({
      kind: data.get("kind"),
      contact: data.get("contact"),
      comment: data.get("comment") || "",
      consent: data.get("consent"),
      website: data.get("website") || "",
    });
    if (!parsed.success) throw new Error("Проверьте контакт и согласие на обработку материалов.");
    const input = parsed.data;
    const file = data.get("file");
    const upload = file instanceof File && file.size > 0 ? file : null;
    if (upload && (!validateFile(upload) || input.kind !== "review"))
      throw new Error("Допустимы JPG, PNG, WebP или PDF до 10 МБ.");
    // Validation authorizes only this narrowly scoped public submission, not reads.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 3600000).toISOString();
    const { count, error: limitError } = await supabaseAdmin
      .from("legal_requests")
      .select("id", { count: "exact", head: true })
      .eq("contact", input.contact)
      .gte("created_at", since);
    if (limitError) throw new Error("Сервис временно недоступен. Попробуйте позже.");
    if ((count || 0) >= 3)
      throw new Error("Вы уже отправили несколько заявок. Попробуйте через час.");
    const id = crypto.randomUUID();
    const extension =
      upload?.type === "application/pdf"
        ? "pdf"
        : upload?.type === "image/png"
          ? "png"
          : upload?.type === "image/webp"
            ? "webp"
            : "jpg";
    const path = upload ? `${id}/protocol.${extension}` : null;
    if (upload && path) {
      const { error } = await supabaseAdmin.storage
        .from("legal-materials")
        .upload(path, await upload.arrayBuffer(), { contentType: upload.type, upsert: false });
      if (error) throw new Error("Не удалось сохранить файл. Повторите отправку.");
    }
    const { error } = await supabaseAdmin
      .from("legal_requests")
      .insert({
        id,
        kind: input.kind,
        contact: input.contact,
        comment: input.comment,
        file_path: path,
        file_name: upload?.name.slice(0, 255) || null,
      });
    if (error) {
      if (path) await supabaseAdmin.storage.from("legal-materials").remove([path]);
      throw new Error("Заявка не сохранена. Повторите отправку.");
    }
    return { id, saved: true };
  });
