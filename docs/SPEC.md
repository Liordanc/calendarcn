# Specification Document (SPEC)

## Project Goal
To provide a highly interactive, beautifully crafted open-source calendar interface for React applications. It aims to replicate the premium feel of tools like Notion Calendar, offering seamless time blocking, event inspection, and a modular architecture easily integrated into broader productivity tools.

## User Stories
1. **As a user**, I want to view my schedules in a synchronized weekly or daily grid, so that I can plan my day effectively.
2. **As a user**, I want to click on an event pill to reveal an inspector panel or popover, so that I can see the event's detailed information (links, attendees, colors).
3. **As a user**, I want to toggle individual calendars (e.g., Work, Personal) on or off from the sidebar, so that I can focus on specific contexts.
4. **As a user**, I want the calendar to respect my system's dark/light mode preference, so that it is comfortable to use in any lighting condition.
5. **As an international user**, I want full RTL (Right-to-Left) support, so that the calendar flows naturally in my native language.

## Acceptance Criteria (Core Feature: Event Rendering Grid)
- Events must be positioned absolutely within the time column accurately proportional to their start and end times.
- Overlapping events must dynamically calculate their widths and offsets to visually sit side-by-side without obscuring one another.
- The "current time" indicator line must automatically update to reflect the user's local time accurately over the grid.
- All-day events must be separated into a distinct "All Day Shelf" above the scrollable daily time grid.

## Known Edge Cases & Constraints
- Handling timezones consistently on both client and server boundaries to avoid Next.js hydration mismatches.
- Dealing with complex CSS grid intersections on smaller viewports.
- The heavy reliance on purely absolute positioning in the week view may constrain performance with thousands of events if not properly virtualized. <!-- TODO: verify this -->
