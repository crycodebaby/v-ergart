const berlinCalendar = new Intl.DateTimeFormat("en", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

const dayInMilliseconds = 86_400_000;

export function getAdventWeek(now = new Date()): number {
  const parts = berlinCalendar.formatToParts(now);
  const year = Number(parts.find(({ type }) => type === "year")?.value);
  const month = Number(parts.find(({ type }) => type === "month")?.value);
  const day = Number(parts.find(({ type }) => type === "day")?.value);
  const today = Date.UTC(year, month - 1, day);
  const christmasEve = new Date(Date.UTC(year, 11, 24));
  const fourthAdvent = christmasEve.getTime() - christmasEve.getUTCDay() * dayInMilliseconds;
  const firstAdvent = fourthAdvent - 21 * dayInMilliseconds;

  if (today < firstAdvent || today > christmasEve.getTime()) return 0;
  return Math.floor((today - firstAdvent) / (7 * dayInMilliseconds)) + 1;
}
