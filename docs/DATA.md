# Data Models & Management

## Entities Overview

*Note: As the project currently operates largely in local/mock states, the following entity representations map strictly to the types found in the UI (`week-view-types.ts` / `event-utils.ts`)*.

### Event
The core atomic unit of the calendar application.
- `id` (String): Unique identifier.
- `title` (String): Display name of the event.
- `start` / `startTime` (Date IsoString): Start bounds.
- `end` / `endTime` (Date IsoString): End bounds.
- `isAllDay` (Boolean): Determines sorting into the top shelf vs time grid.
- `calendarId` (String): Foreign key relating to the specific calendar filter.
- `color` (String/Enum): Display motif associated with the app UI constants (`event-cyan`, `event-purple`).
- `attendees` (Array of Users / Profiles): List of related participant data.
- `description` / `url`: Contextual web links and text notes.

### Calendar (Collection)
A grouping concept holding multiple events.
- `id` (String): Unique identifier.
- `name` (String): "Work", "Personal", "Design Syncs".
- `colorId` (String): Master color to assign new events derived from this list.
- `isVisible` (Boolean): Local user state for visibility toggling.

## Relationships
- **Calendar to Events**: One-to-Many (1-N). An individual calendar controls dozens of events. 
- **Events to Attendees**: Many-to-Many (N-N). An event has multiple attendees, an attendee attends multiple events.

## Access Control & Security
- **Current state**: None explicitly handled locally. 
- **Target state**: Users should only read/write their own Calendar schedules or schedules actively shared via organization policies. All API queries should enforce ownership logic. <!-- TODO: verify this -->

## Indexes & Scalability
- **Date Range Querying**: Any future database architecture will need highly indexed start/end timestamps, querying efficiently using bounding box ranges (`where start > rangeStart AND end < rangeEnd`) to performantly render week constraints without fetching global history.
