export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const clock = (h) => `${h % 12 || 12} ${h % 24 < 12 ? 'am' : 'pm'}`;

/** Day and hour in India, whatever the visitor's own time zone is. */
export function indiaNow(ms = Date.now()) {
  const d = new Date(ms + 5.5 * 3600e3);
  return { day: d.getUTCDay(), hour: d.getUTCHours() + d.getUTCMinutes() / 60 };
}

export function openState(b, { day, hour } = indiaNow()) {
  const today = b.closedDay !== day;
  if (today && hour >= b.open && hour < b.close) return { open: true, text: `Open until ${clock(b.close)}` };
  if (today && hour < b.open) return { open: false, text: `Closed now, opens at ${clock(b.open)}` };
  const skip = (day + 1) % 7 === b.closedDay ? 2 : 1;
  const when = skip === 1 ? 'tomorrow' : `on ${DAYS[(day + skip) % 7]}`;
  return { open: false, text: `Closed now, opens ${when} at ${clock(b.open)}` };
}
