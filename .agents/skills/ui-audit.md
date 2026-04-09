# Skill: UI Audit – Full Quality Gate

When triggered, perform a full visual, functional, and design system audit.
Do NOT approve until ALL checks below pass.

---

## Step 1 – Run tests and linter (MANDATORY)

```bash
npm run test
```
→ Paste the FULL terminal output. All tests must be green.

```bash
npm run lint
```
→ Paste the FULL terminal output. Zero errors, zero warnings.

If either fails → immediately return ❌ REJECTED. Do not continue.

---

## Step 2 – Start the app

```bash
npm run dev
```

Open the browser. Navigate through every relevant screen.

---

## Step 3 – RTL & Hebrew Checklist

### Standards: W3C HTML spec, WCAG 2.1, CSS logical properties

- [ ] `<html dir="rtl" lang="he">` exists
- [ ] All UI text is in Hebrew
- [ ] All text is right-aligned by default
- [ ] No text bleeding to the left in RTL context
- [ ] Dates formatted as he-IL (e.g. יום רביעי, 8 באפריל 2026)
- [ ] Icons and arrows face the correct RTL direction
- [ ] Form inputs: text starts from the right
- [ ] Dropdowns and select menus open in RTL direction
- [ ] Tooltips positioned correctly in RTL

---

## Step 4 – Layout & Grid Checklist

### Standards: Visual QA, CSS overflow rules

- [ ] Main grid renders correctly – no broken columns
- [ ] Grid lines and borders visible where expected
- [ ] Cards and cells aligned consistently
- [ ] No overlapping elements
- [ ] No elements cut off or overflowing
- [ ] Consistent padding/margin throughout
- [ ] Section dividers and separators intact

---

## Step 5 – Navigation & Functionality Checklist

### Standards: Functional testing

- [ ] Month view renders correctly as a full monthly calendar
- [ ] Week view renders correctly as an hourly weekly grid
- [ ] Month ↔ Week toggle works correctly
- [ ] Forward navigation (next month / next week) works
- [ ] Backward navigation (previous month / previous week) works
- [ ] Active/selected day highlighted correctly
- [ ] Clicking a day opens the correct view or action
- [ ] No broken links or missing routes
- [ ] No console errors in the browser

---

## Step 6 – UI States Checklist

### Standards: UX best practices (NN/g, Material, Apple HIG)

- [ ] ✅ Normal state – data loads and renders correctly
- [ ] ⏳ Loading state – skeleton or spinner visible (not blank screen)
- [ ] 📭 Empty state – meaningful Hebrew message + call to action
- [ ] 🚫 Error state – clear Hebrew error message + recovery action shown

---

## Step 7 – Mobile Checklist (375px)

### Standards: Google Mobile-Friendly, Apple HIG, WCAG 2.5.5

Resize browser to 375px width and check:

- [ ] No horizontal scroll
- [ ] Layout fits within 375px
- [ ] Sidebar collapses or hides on mobile
- [ ] All text readable (minimum 14px)
- [ ] All tap targets at least 44x44px
- [ ] Navigation accessible on mobile
- [ ] RTL maintained on mobile

---

## Step 8 – Design System Consistency (ShadCN/UI + Tailwind)

### Standards: ShadCN/UI docs, Tailwind design tokens, project GEMINI.md

Scan the codebase AND visually verify:

### 8.1 – Components
- [ ] All buttons use ShadCN `<Button>` component
      (no raw `<button>` styled manually)
- [ ] Button variants used consistently:
      - Primary actions → `variant="default"`
      - Secondary actions → `variant="outline"`
      - Dangerous actions → `variant="destructive"`
      - Ghost actions → `variant="ghost"`
- [ ] All cards/panels use ShadCN `<Card>` component
- [ ] All dialogs/modals use ShadCN `<Dialog>`
- [ ] All forms use ShadCN `<Form>` + React Hook Form
- [ ] All inputs use ShadCN `<Input>` / `<Textarea>`
- [ ] All dropdowns use ShadCN `<Select>` or `<DropdownMenu>`
- [ ] All tooltips use ShadCN `<Tooltip>`

### 8.2 – Colors
- [ ] No hardcoded hex colors (e.g. `text-[#333]`, `bg-[#1a1a1a]`)
- [ ] No arbitrary Tailwind color classes (e.g. `text-blue-500`, `bg-red-300`)
      unless they are part of the project design tokens
- [ ] All colors come from design tokens:
      `text-primary`, `text-muted-foreground`, `bg-background`,
      `bg-card`, `border`, `text-destructive` etc.
- [ ] Dark mode colors work correctly on all components

### 8.3 – Typography
- [ ] No hardcoded font sizes (e.g. `text-[17px]`, `text-[13px]`)
- [ ] Typography scale used consistently:
      - Page titles → `text-2xl` or `text-xl`
      - Section headings → `text-lg`
      - Body text → `text-base` or `text-sm`
      - Labels/metadata → `text-xs`
- [ ] Font weight consistent:
      - Headings → `font-semibold` or `font-bold`
      - Body → `font-normal`
- [ ] Line height consistent and readable

### 8.4 – Spacing
- [ ] No arbitrary spacing values (e.g. `p-[13px]`, `mt-[7px]`)
- [ ] Spacing follows Tailwind 4px scale:
      `p-1`(4px), `p-2`(8px), `p-4`(16px), `p-6`(24px), `p-8`(32px)
- [ ] Consistent gap between cards/items throughout the app
- [ ] Consistent padding inside cards/panels

### 8.5 – Icons
- [ ] All icons from Lucide React only
      (no mixing with HeroIcons, Material Icons, FontAwesome)
- [ ] Icon sizes consistent:
      - Inline with text → `size={16}` or `size={18}`
      - Standalone/action → `size={20}` or `size={24}`
- [ ] All icon-only buttons have `aria-label`

### 8.6 – Dark Mode
- [ ] All ShadCN components display correctly in dark mode
- [ ] No hardcoded colors that break in dark mode
- [ ] Toggle between light/dark works without layout shifts
- [ ] All text readable in both modes (contrast ratio 4.5:1 minimum)

---

## Step 9 – Screenshots (MANDATORY)

Save all screenshots to: `docs/qa-screenshots/[TODAY-DATE]/`

```bash
mkdir -p docs/qa-screenshots/[TODAY-DATE]
```

Take and save a screenshot of:
1. `calendar-desktop.png` – Main calendar view, Hebrew, desktop
2. `week-view.png` – Week view, Hebrew, desktop
3. `month-view.png` – Month view, Hebrew, desktop
4. `mobile-375px.png` – Any view at 375px width
5. `dark-mode.png` – Dark mode (if applicable)
6. `broken-[element].png` – Any broken element found

---

## Step 10 – Code Scan for Design System Violations

Run these searches in the codebase and report findings:

```bash
# Check for hardcoded hex colors
grep -r "#[0-9a-fA-F]\{3,6\}" --include="*.tsx" --include="*.ts" --include="*.css" .

# Check for arbitrary Tailwind values
grep -r "\[.*px\]" --include="*.tsx" --include="*.ts" .

# Check for raw <button> elements (should use ShadCN Button)
grep -r "<button" --include="*.tsx" .

# Check for mixed icon libraries
grep -r "from '@heroicons" --include="*.tsx" .
grep -r "from 'react-icons" --include="*.tsx" .
```

Report any findings in the audit report.

---

## Step 11 – Final Report

### ✅ APPROVED

```
✅ APPROVED

Tests: [X passed, 0 failed]
Lint: [0 errors, 0 warnings]
Screenshots: saved to docs/qa-screenshots/[DATE]/

RTL & Hebrew: ✅
Layout & Grid: ✅
Navigation: ✅
UI States: ✅
Mobile (375px): ✅
Design System (ShadCN/Tailwind): ✅
Dark Mode: ✅

All checks passed.
Implementation agent may proceed to update docs and CHANGELOG.
```

### ❌ REJECTED

```
❌ REJECTED – Issues Found

Tests: [output]
Lint: [output]
Screenshots: saved to docs/qa-screenshots/[DATE]/

| # | Issue                        | Location / Component  | Category        | Severity |
|---|------------------------------|-----------------------|-----------------|----------|
| 1 | [clear description]          | [file or component]   | [category]      | High     |
| 2 | [clear description]          | [file or component]   | [category]      | Medium   |
| 3 | [clear description]          | [file or component]   | [category]      | Low      |

Categories: RTL | Layout | Navigation | UI States | Mobile | Design System | Dark Mode | Code Quality

Fix ALL High severity issues and re-submit for audit.
```

---

## Severity Guide

| Severity | Meaning | Must fix? |
|----------|---------|-----------|
| **High** | Broken functionality, broken layout, wrong component, hardcoded color | ✅ Must fix |
| **Medium** | Visual inconsistency, wrong variant, spacing issue | ⚠️ Should fix |
| **Low** | Minor polish, optional improvement | 🔵 Optional |

Only ✅ APPROVED when zero High issues remain.
