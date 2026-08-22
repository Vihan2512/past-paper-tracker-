export function toISO(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function startOfWeek(d: Date) {
  const day = d.getDay(); // 0 = Sun
  const diff = day === 0 ? -6 : 1 - day; // week starts Monday, but grid header shows Sun first per screenshot
  const monday = new Date(d);
  monday.setDate(d.getDate() + diff);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() - 1);
  return sunday;
}

export function addDays(d: Date, n: number) {
  const nd = new Date(d);
  nd.setDate(d.getDate() + n);
  return nd;
}

export function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export function addMonths(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}

export function monthGrid(d: Date) {
  const first = startOfMonth(d);
  const firstWeekday = first.getDay(); // 0 sun
  const gridStart = addDays(first, -firstWeekday);
  return Array.from({ length: 42 }).map((_, i) => addDays(gridStart, i));
}

export const HOURS = Array.from({ length: 24 }).map((_, h) => h);

export function hourLabel(h: number) {
  const period = h < 12 ? "AM" : "PM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour} ${period}`;
}

export function minutesFromMidnight(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + (m || 0);
}

export const WEEKDAY_LABELS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
export const MINI_WEEKDAY_LABELS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
