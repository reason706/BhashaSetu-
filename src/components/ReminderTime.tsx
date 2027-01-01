import React, { useState } from 'react';
import { CalendarPlus, Download } from 'lucide-react';
import { calendarFile, getReminderTime, googleCalendarLink, saveReminderTime } from '../utils/reminder';

/** Choose a time and put a daily event in the learner's own calendar, which does the reminding. */
export function ReminderTime({ minutes }: { minutes: number }) {
  const [time, setTime] = useState(getReminderTime);
  const length = Math.max(5, minutes);

  const download = () => {
    const url = URL.createObjectURL(new Blob([calendarFile(time, length)], { type: 'text/calendar' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bhashasetu-reminder.ics';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="py-4 border-b border-[#EFEAE0] dark:border-[#2E2924] flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="reminder-time" className="text-[13px] font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
          Every day at
        </label>
        <input
          id="reminder-time"
          type="time"
          value={time}
          onChange={(e) => {
            if (!e.target.value) return;
            setTime(e.target.value);
            saveReminderTime(e.target.value);
          }}
          className="h-10 px-3 rounded-xl border border-[#E6E0D4] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F5F2EB] dark:[color-scheme:dark]"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          href={googleCalendarLink(time, length, Intl.DateTimeFormat().resolvedOptions().timeZone)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-p btn-sm"
        >
          <CalendarPlus className="w-4 h-4" />
          Google Calendar
        </a>
        <button type="button" onClick={download} className="btn btn-g btn-sm">
          <Download className="w-4 h-4" />
          Other calendar
        </button>
      </div>
      <p className="muted m-0 text-xs leading-relaxed">
        Your calendar sends the reminder, even when this app is closed. If you change the time or turn this off, change or delete the event in your calendar too.
      </p>
    </div>
  );
}
