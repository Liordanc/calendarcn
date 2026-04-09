import React from 'react';
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { WeekView } from '../week-view';
import { ThemeProvider } from 'next-themes';

test('renders monthly grid when Month view is selected', () => {
  render(
    <ThemeProvider attribute="class" defaultTheme="light">
      <WeekView view="month" currentDate={new Date(2026, 3, 7)} events={[]} />
    </ThemeProvider>
  );
  
  // The month view renders days of the week like "Sun", "Mon", etc.
  // And it shouldn't render the time axis (e.g. 00:00, 01:00) which would indicate hourly grid.
  
  // Check if it renders month view
  // MonthViewGrid uses Hebrew day names now (e.g. "יום א'")
  expect(screen.getByText(/יום ראשון/i)).toBeInTheDocument();
  
  // Ensure that time axis is NOT present
  const timeAxisMatch = screen.queryByText('12:00');
  expect(timeAxisMatch).not.toBeInTheDocument();
});
