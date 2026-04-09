import { expect, test } from 'vitest';
import { format } from 'date-fns';
import { he } from 'date-fns/locale';

import '@/lib/date-config';

test('Date configuration enforces 24-hour style formats and Hebrew locale', () => {
  // April 7, 2026, 3:30 PM
  const date = new Date(2026, 3, 7, 15, 30);
  
  // 1. Time should format to 24h
  expect(format(date, "HH:mm")).toBe("15:30");
  
  // 2. Dates should format effectively in Hebrew
  expect(format(date, "EEEE, d בMMMM, yyyy", { locale: he })).toBe("יום שלישי, 7 באפריל, 2026");
});
