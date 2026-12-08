import { Fragment } from "react";
import { legalTextParts, type CourtDocument } from "@/lib/legal-documents";
function LegalText({ text }: { text: string }) {
  return legalTextParts(text).map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>);
}
export function CourtDocumentPreview({ document: doc }: { document: CourtDocument }) {
  return (
    <div className="court-document">
      {doc.demo && <p className="court-demo">ДЕМО-ВЕРСИЯ — НЕ ДЛЯ ПОДАЧИ В СУД</p>}
      <div className="court-header">{doc.header.map((line, index) => <p key={index}>{line}</p>)}</div>
      <div className="court-title"><strong>{doc.title}</strong><span>{doc.subtitle}</span></div>
      {doc.paragraphs.map((paragraph, index) => <p key={index} className="court-paragraph"><LegalText text={paragraph} /></p>)}
      {doc.demo ? <p className="court-paragraph">[Полный текст доступен в расширенном пакете]</p> : <>
        <p className="court-requests-title">ПРОШУ:</p>
        <ol className="court-requests list-decimal">{doc.requests.map((request, index) => <li key={index}><LegalText text={request} /></li>)}</ol>
        {doc.attachments.length > 0 && <div className="court-attachments"><strong>Приложения:</strong><ol className="list-decimal pl-6">{doc.attachments.map((item, index) => <li key={index}>{item}</li>)}</ol></div>}
      </>}
      <div className="court-signature"><span>{doc.date}</span><span>Подпись: ______________ / {doc.name} /</span></div>
    </div>
  );
}
