// A website cannot wake a phone by itself, so the daily reminder is a repeating calendar event.
const KEY = 'bhashasetu_reminder_time';
const TITLE = 'Practise English with BhashaSetu';

export function getReminderTime(): string {
  const saved = typeof window !== 'undefined' ? window.localStorage.getItem(KEY) : null;
  return saved && /^\d\d:\d\d$/.test(saved) ? saved : '19:00';
}

export function saveReminderTime(time: string) {
  window.localStorage.setItem(KEY, time);
}

const pad = (n: number) => String(n).padStart(2, '0');

/** The first event: today, or tomorrow when that time has passed. Written in the phone's own time. */
function eventTimes(time: string, minutes: number, now: Date): [string, string] {
  const [h, m] = time.split(':').map(Number);
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);
  if (start <= now) start.setDate(start.getDate() + 1);
  const end = new Date(start.getTime() + minutes * 60000);
  const text = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  return [text(start), text(end)];
}

export function googleCalendarLink(time: string, minutes: number, zone: string, now = new Date()): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: TITLE,
    dates: eventTimes(time, minutes, now).join('/'),
    recur: 'RRULE:FREQ=DAILY',
  });
  if (zone) params.set('ctz', zone);
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function calendarFile(time: string, minutes: number, now = new Date()): string {
  const [start, end] = eventTimes(time, minutes, now);
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BhashaSetu//Daily reminder//EN',
    'BEGIN:VEVENT',
    'UID:daily-reminder@bhashasetu',
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    'RRULE:FREQ=DAILY',
    `SUMMARY:${TITLE}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${TITLE}`,
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
