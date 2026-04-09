# UI/UX Specifications

## Screen Inventory
1. **Main Dashboard (Calendar View)**: The unified application screen containing the left navigator, center grid, right property inspector, and global top toolbar.

## Main User Flow
1. **Launch**: User loads application. Initial date is set to "Today" based on local time. Focus defaults to "Week" view.
2. **Navigation**: User uses mini-calendar or top chevron navigation to jump dates. Top-bar layout buttons pivot the center grid mode (Day, Week, Month).
3. **Event Inspection**: User clicks an event block in the center grid. 
   - A contextual overlay or the right inspector (`sidebar-right`) slides/fills with the specific event Details, Schedule, Context (Color), and Attendees.

## Key Screens & States

### Center Calendar Grid
- **Normal State**: Displays a CSS grid background with horizontally mapped days and vertically mapped times. Events rendered over time blocks.
- **Empty State**: Raw grid showing a completely open schedule. Empty slots trigger hover indications allowing quick-add actions.
- **Loading State**: Unspecified / relying on React suspense fallbacks. <!-- TODO: verify this -->
- **Error State**: React error boundaries capture failure to process event overlaps or external data.

### Sidebars
- **Left Navigator**: Contains a functional mini-calendar component, a customizable list of calendars grouped by category, and quick add buttons.
- **Right Inspector**: Read/write interface for event data bound to the actively selected event. Can be dismissed to expand the calendar real estate. 

## Responsive & RTL Requirements
- **Mobile**: The three-pane setup degrades. Sidebars likely transition into drawer or hamburger menu components at smaller breakpoints.
- **RTL**: Global `RTLProvider` reverses layout flow. Days align right-to-left, left sidebar visually acts as the right-oriented start edge.
