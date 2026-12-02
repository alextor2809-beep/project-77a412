import { addYears, differenceInCalendarDays, startOfDay } from "date-fns";

export interface StatuteResult {
  expirationDate: Date;
  daysRemaining: number;
  isExpired: boolean;
}

/**
 * Calculates the 1-year statute of limitations under Art. 4.5 KoAP RF
 * for Art. 12.26 KoAP RF (1 year from the date of the offense / protocol).
 */
export function calculateStatuteOfLimitations(
  protocolDate: Date,
  today: Date = new Date(),
): StatuteResult {
  const start = startOfDay(protocolDate);
  const current = startOfDay(today);
  const expirationDate = addYears(start, 1);
  const daysRemaining = differenceInCalendarDays(expirationDate, current);

  return {
    expirationDate,
    daysRemaining,
    isExpired: daysRemaining <= 0,
  };
}

export function pluralizeDays(count: number): string {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return "дней";
  if (last === 1) return "день";
  if (last >= 2 && last <= 4) return "дня";
  return "дней";
}