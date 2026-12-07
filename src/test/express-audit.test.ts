import { describe, expect, it } from "vitest";
import { analyzeAnswers, QUESTIONS, type Answer } from "@/lib/express-audit";
import {
  TEMPLATES,
  isFreeTemplate,
  PACKAGE_PRICE,
  buildDocument,
  EMPTY_FIELDS,
  documentBlob,
} from "@/lib/legal-documents";
import { validateFile, MAX_FILE_SIZE } from "@/lib/intake-validation";
const baseline: Answer[] = ["yes", "yes", "yes", "no", "no", "yes", "no", "no"];
describe("Express audit rules", () => {
  it("has eight questions", () => expect(QUESTIONS.length).toBe(8));
  const checks: [number, Answer, string][] = [
    [0, "no", "ст. 27.12"],
    [1, "no", "ч. 2 ст. 27.12"],
    [2, "no", "ст. 25.1"],
    [3, "yes", "ст. 1.5"],
    [4, "yes", "26.11"],
    [5, "no", "28.2"],
    [6, "yes", "26.7"],
    [7, "yes", "30.3"],
  ];
  it.each(checks)("question %i maps answer %s to legal basis %s", (i, value, law) => {
    const answers = [...baseline];
    answers[i] = value;
    const result = analyzeAnswers(answers);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0]?.law).toContain(law);
  });
  it("unknown answers never fabricate findings", () => {
    const result = analyzeAnswers(Array<Answer>(8).fill("unknown"));
    expect(result.findings).toHaveLength(0);
    expect(result.unknown).toBe(8);
  });
  it("baseline is low", () => expect(analyzeAnswers(baseline).index).toBe("Низкий"));
  it("two procedure issues are medium", () =>
    expect(analyzeAnswers(["no", "no", "yes", "no", "no", "yes", "no", "no"]).index).toBe(
      "Средний",
    ));
  it("four procedure issues are high", () =>
    expect(analyzeAnswers(["no", "no", "no", "yes", "no", "yes", "no", "no"]).index).toBe(
      "Высокий",
    ));
  it("recording is evidence, not a violation", () => {
    const result = analyzeAnswers(["yes", "yes", "yes", "no", "no", "yes", "yes", "no"]);
    expect(result.score).toBe(0);
    expect(result.findings[0]?.kind).toBe("evidence");
  });
});
describe("Document access", () => {
  it("first two documents are free", () => {
    expect(isFreeTemplate(0)).toBe(true);
    expect(isFreeTemplate(1)).toBe(true);
  });
  it("last three documents belong to the package", () => {
    expect([2, 3, 4].map(isFreeTemplate)).toEqual([false, false, false]);
    expect(TEMPLATES.length).toBe(5);
  });
  it("package costs 1490 rubles", () => expect(PACKAGE_PRICE).toBe(1490));
  it("substitutes court and applicant data", () => {
    const doc = buildDocument(
      0,
      { ...EMPTY_FIELDS, court: "Суд № 15", name: "Петров Пётр", caseNumber: "5-12/2026" },
      "07.12.2026",
    );
    expect(doc).toContain("Суд № 15");
    expect(doc).toContain("Петров Пётр");
    expect(doc).toContain("5-12/2026");
  });
  it("exports correct document MIME", () =>
    expect(documentBlob("test", "doc").type).toBe("application/msword"));
});
describe("Private file intake", () => {
  it("accepts PDF up to 10 MB", () =>
    expect(validateFile({ size: MAX_FILE_SIZE, type: "application/pdf" })).toBe(true));
  it("rejects oversized files", () =>
    expect(validateFile({ size: MAX_FILE_SIZE + 1, type: "application/pdf" })).toBe(false));
  it("rejects executable uploads", () =>
    expect(validateFile({ size: 10, type: "application/x-msdownload" })).toBe(false));
});
