# 🚨 Immediate QA Audit – Run Now

The feature has already been implemented.
Run a full QA audit on the current state of the app RIGHT NOW.

---

## Your role for this session: qa-agent

Use the ui-audit skill to audit the current implementation.

Specifically check:
1. Hebrew RTL – did the translation and RTL conversion work correctly?
2. Calendar grid – are all grid lines and borders intact?
3. Navigation – does Month↔Week toggle still work?
4. Mobile – does the layout work at 375px?
5. Regressions – did anything break that was working before?

---

## Mandatory steps (do not skip any):

### Step 1 – Run tests
```bash
npm run test
```
Paste the FULL output here.

### Step 2 – Run linter
```bash
npm run lint
```
Paste the FULL output here.

### Step 3 – Start the app
```bash
npm run dev
```
Open the browser. Navigate through the app.

### Step 4 – Take screenshots
- Main calendar view (Hebrew, desktop)
- Week view
- Month view
- Mobile at 375px
- Any broken element you find

### Step 5 – Return a structured report

Use this format:

If ALL checks pass:
```
✅ APPROVED
Tests: [X passed, 0 failed]
Lint: [0 errors, 0 warnings]
Screenshots: [attached]
All checks passed.
```

If issues found:
```
❌ REJECTED – Issues Found

| # | Issue                  | Location           | Severity |
|---|------------------------|--------------------|----------|
| 1 | [description]          | [component/file]   | High     |
| 2 | [description]          | [component/file]   | Medium   |

Fix ALL High severity issues and re-run this audit.
```

---

⚠️ Rules:
- Do NOT self-approve. Only approve if you verified the running app.
- Do NOT summarize test output. Paste it in full.
- Do NOT say "looks good" without screenshots.
