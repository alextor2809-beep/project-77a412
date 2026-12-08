import { SERVICE_NAME } from "./site-content";
export const PACKAGE_PRICE = 1490;
export const TEMPLATES = [
  { title: "Ознакомление с делом и фотофиксация", law: "ст. 25.1 КоАП РФ", free: true },
  { title: "Истребование полной видеозаписи", law: "ст. 24.4, 26.10 КоАП РФ", free: true },
  { title: "Вызов инспекторов, понятых или врача", law: "ст. 25.6 КоАП РФ", free: false },
  { title: "Приобщение аудиозаписи и стенограммы", law: "ч. 3 ст. 24.3, ст. 26.7 КоАП РФ", free: false },
  { title: "Объяснения о провокации и отсутствии состава", law: "ст. 25.1 КоАП РФ", free: false },
] as const;
export type DocumentFields = { court: string; caseNumber: string; name: string; address: string; phone: string; protocolDate: string; inspector: string; circumstances: string };
export const EMPTY_FIELDS: DocumentFields = { court: "", caseNumber: "", name: "", address: "", phone: "", protocolDate: "", inspector: "", circumstances: "" };
export type CourtDocument = { header: string[]; title: string; subtitle: string; paragraphs: string[]; requests: string[]; attachments: string[]; date: string; name: string; demo: boolean };
export function isFreeTemplate(id: number) { return TEMPLATES[id]?.free === true; }
export function createCourtDocument(id: number, f: DocumentFields, date: string): CourtDocument {
  const context = `В производстве суда находится дело в отношении меня по ч. 1 ст. 12.26 КоАП РФ. Протокол об административном правонарушении от ${f.protocolDate || "[дата]"}, составлен: ${f.inspector || "[ФИО и должность инспектора]"}.`;
  const circumstances = f.circumstances || "[Укажите факты, даты, таймкоды и значение доказательств для дела]";
  const variants = [
    { subtitle: "об ознакомлении с материалами дела и фотофиксации", paragraphs: [context, "В целях реализации права на защиту на основании ст. 25.1 и 24.4 КоАП РФ необходимо ознакомиться с материалами дела и получить их копии.", circumstances], requests: ["Предоставить возможность ознакомиться со всеми материалами дела, включая видеозаписи и приложения, и снять копии и фотографии собственными техническими средствами.", "Сообщить время и место ознакомления с материалами дела."], attachments: [] },
    { subtitle: "об истребовании полной видеозаписи", paragraphs: [context, circumstances, "Полная видеозапись необходима для проверки последовательности действий, соблюдения процедуры и сопоставления с протоколами. Ходатайство заявляется на основании ст. 24.4, 26.2 и 26.10 КоАП РФ."], requests: ["Истребовать у подразделения ГИБДД полную имеющуюся запись с нагрудного регистратора инспектора и регистратора патрульного автомобиля за период оформления материалов в отношении меня, включая отстранение, освидетельствование на месте, направление на медицинское освидетельствование и фиксацию отказа.", "Исследовать запись в судебном заседании и предоставить возможность ознакомиться с ней. При отсутствии записи истребовать сведения о причинах её отсутствия."], attachments: [] },
    { subtitle: "о вызове и допросе свидетелей", paragraphs: [context, circumstances, "Указанным лицам могут быть известны обстоятельства дела. Ходатайство заявляется на основании ст. 24.4, 25.1 и 25.6 КоАП РФ. ФИО, известные адреса вызова и вопросы к каждому лицу указаны в изложенных обстоятельствах."], requests: ["Вызвать и допросить в качестве свидетелей указанных выше инспекторов, понятых или врача.", "Выяснить последовательность действий, содержание разъяснений и причины указанных противоречий."], attachments: [] },
    { subtitle: "о приобщении аудиозаписи и стенограммы", paragraphs: [context, circumstances, "На основании ст. 24.4, 25.1, 26.2 и 26.7 КоАП РФ представленная запись может иметь значение для установления обстоятельств дела. Если запись сделана в открытом судебном заседании, её ведение предусмотрено ч. 3 ст. 24.3 КоАП РФ. Дата, место, участники, способ получения, имя файла и существенные таймкоды приведены выше."], requests: ["Приобщить представленную аудиозапись и её стенограмму к материалам дела.", "Исследовать запись в заседании и сопоставить её с другими доказательствами."], attachments: ["Носитель с оригинальной аудиозаписью (указать).", "Стенограмма (указать количество листов)."] },
    { subtitle: "по делу об административном правонарушении", paragraphs: [context, "В порядке ст. 25.1 КоАП РФ сообщаю обстоятельства, имеющие значение для рассмотрения дела.", circumstances, "Доводы о введении в заблуждение и отсутствии вины подлежат проверке. Само утверждение о провокации не означает наличия основания для прекращения производства."], requests: ["Проверить изложенные доводы и исследовать доказательства в совокупности в соответствии со ст. 24.1, 26.1 и 26.11 КоАП РФ.", "При установлении отсутствия события или состава административного правонарушения прекратить производство по соответствующему основанию ч. 1 ст. 24.5 КоАП РФ."], attachments: ["Подтверждающие материалы: [перечень]."] },
  ];
  const variant = variants[id] ?? variants[0];
  if (!variant) throw new Error("Шаблон не найден");
  return { ...variant, header: [f.court || "[Наименование суда]", `От: ${f.name || "[ФИО заявителя]"}`, `Адрес: ${f.address || "[Адрес регистрации]"}`, `Телефон: ${f.phone || "[Телефон]"}`, `Дело № ${f.caseNumber || "[если известен]"}`], title: id === 4 ? "ПИСЬМЕННЫЕ ОБЪЯСНЕНИЯ" : "ХОДАТАЙСТВО", date, name: f.name || "[ФИО]", demo: false };
}
export function previewDocument(doc: CourtDocument, free: boolean): CourtDocument {
  return free ? doc : { ...doc, demo: true, paragraphs: doc.paragraphs.slice(0, 1), requests: [], attachments: [] };
}
export function documentText(doc: CourtDocument) {
  const parts = [doc.demo ? "ДЕМО-ВЕРСИЯ — НЕ ДЛЯ ПОДАЧИ В СУД\n" : "", doc.header.join("\n"), `\n${doc.title}\n${doc.subtitle}\n`, ...doc.paragraphs];
  if (doc.demo) parts.push("[Полный текст доступен в расширенном пакете]\nШаблон стенограммы: Таймкод | Участник | Дословная реплика | Примечание");
  else parts.push("ПРОШУ:", ...doc.requests.map((text, i) => `${i + 1}. ${text}`), ...(doc.attachments.length ? ["Приложения:", ...doc.attachments.map((text, i) => `${i + 1}. ${text}`)] : []));
  parts.push(`${doc.date}                     Подпись: ______________ / ${doc.name} /`);
  return parts.filter(Boolean).join("\n\n");
}
export function buildDocument(id: number, fields: DocumentFields, date: string) { return documentText(createCourtDocument(id, fields, date)); }
export function escapeHtml(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
export function legalTextParts(value: string) { return value.split(/((?:(?:ч\.|п\.)\s*\d+\s*)*ст\.\s*\d+(?:\.\d+)?(?:\s*(?:,|и)\s*\d+(?:\.\d+)?)*\s*КоАП РФ)/g); }
export function formatLegalHtml(text: string) { return legalTextParts(text).map((part, index) => index % 2 ? `<strong>${escapeHtml(part)}</strong>` : escapeHtml(part)).join(""); }
export function documentHtml(doc: CourtDocument) {
  // All variable text is escaped; the same model drives the React preview and Word export.
  const body = `${doc.demo ? '<p class="demo">ДЕМО-ВЕРСИЯ — НЕ ДЛЯ ПОДАЧИ В СУД</p>' : ""}<div class="header">${doc.header.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}</div><div class="title"><strong>${escapeHtml(doc.title)}</strong><br>${escapeHtml(doc.subtitle)}</div>${doc.paragraphs.map((p) => `<p class="paragraph">${formatLegalHtml(p)}</p>`).join("")}${doc.demo ? '<p class="paragraph">[Полный текст доступен в расширенном пакете]</p>' : `<p class="requests-title">ПРОШУ:</p><ol>${doc.requests.map((r) => `<li>${formatLegalHtml(r)}</li>`).join("")}</ol>${doc.attachments.length ? `<div class="attachments"><strong>Приложения:</strong><ol>${doc.attachments.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ol></div>` : ""}`}<table class="signature" width="100%"><tr><td width="25%">${escapeHtml(doc.date)}</td><td width="75%" align="right">Подпись: ______________ / ${escapeHtml(doc.name)} /</td></tr></table>`;
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${escapeHtml(SERVICE_NAME)}</title><style>@page Section1 { size:21cm 29.7cm; margin:2cm 1.5cm 2cm 3cm; } div.Section1 { page:Section1; } body { font-family:"Times New Roman",serif; font-size:14pt; line-height:150%; } p,li,td { font-family:"Times New Roman",serif; font-size:14pt; line-height:150%; } .header { width:50%; margin-left:50%; text-align:right; } .header p { margin:0; } .title { text-align:center; margin:24pt 0 18pt; } .paragraph { text-align:justify; text-indent:1.25cm; margin:0 0 10pt; white-space:pre-wrap; } .requests-title { text-align:center; font-weight:bold; margin:18pt 0 10pt; } ol { text-align:justify; padding-left:1.25cm; } li { margin-bottom:8pt; } .signature { margin-top:28pt; border-collapse:collapse; } .signature td { vertical-align:top; } .attachments { margin-top:18pt; } .demo { text-align:center; font-weight:bold; }</style></head><body><div class="Section1">${body}</div></body></html>`;
}
export function documentBlob(document: string | CourtDocument, format: "doc" | "txt") {
  const text = typeof document === "string" ? document : documentText(document);
  if (format === "txt") return new Blob(["\ufeff", text], { type: "text/plain;charset=utf-8" });
  const html = typeof document === "string" ? `<html><head><meta charset="utf-8"><title>${escapeHtml(SERVICE_NAME)}</title></head><body><pre>${escapeHtml(document)}</pre></body></html>` : documentHtml(document);
  return new Blob(["\ufeff", html], { type: "application/msword" });
}
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
}
