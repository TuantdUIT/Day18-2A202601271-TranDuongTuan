# Prototype Links

## Local Prototype

Open `prototype/index.html` in a browser, or run a local static server from the repository root:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173/prototype/`.

## Options

- Option A: Instructor selects a learner; AI summarizes evidence.
- Option B: AI generates an explainable support queue; instructor reviews and changes it.
- Option C: Learner self-report is combined with activity data; instructor approves AI triage.

## Test Readiness

- [x] Same learner fixture and task across A/B/C
- [x] Critical interaction differs by solution mechanism
- [x] Evidence and uncertainty are visible
- [x] User control and recovery are available
- [x] Global reset returns to the common context
- [ ] Deploy and verify a shareable link for the instructor/TA
