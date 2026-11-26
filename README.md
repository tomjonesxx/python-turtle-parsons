# CodeShuffle – Python Turtle

A static companion to L01–L04 and end-of-unit revision. No accounts, analytics or backend. Progress is stored in localStorage. The site loads Skulpt 1.2.0 from jsDelivr; network access is required. This prototype uses its own block interface rather than js-parsons to support tap and keyboard controls and multi-input grading.

## Deploy
Create a new GitHub repository named `python-challenges`, upload index.html, style.css, app.js and exercises.js to its root, then Settings → Pages → Deploy from a branch → main → / (root). Open the published URL. Direct links use hashes, e.g. `#2-1`.

## Local test
Run `python3 -m http.server 8000` in this directory and open http://localhost:8000. Test a sequence, nested loop, input and selection challenge before classroom use. JavaScript syntax and all 43 reference Python snippets were checked, but browser execution and Surface touch behavior have not been verified in this environment.

## Edit content
Edit exercises.js (or edit build.py and run it to regenerate exercises.js). Each record has id, lesson (0–4), title, task, code (array of indented Python lines), wrong (distractors), inputs (arrays of strings for test cases), hint. Keep IDs stable for links and progress. Starter code is provided. The grader checks the required block multiset and compares executed Turtle command traces for all supplied inputs; it is not a pixel comparator and may reject visually equivalent alternative programs. Input values are supplied automatically from test cases. Unbounded while True loops are intentionally omitted from this first version. The assessment revision problems use parallel tasks rather than exact assessment answers.

## Before use
Check CDN access on the school network, actual Python/Turtle execution, keyboard and touch usability, and the marking of each challenge. No personal data is requested; CDN requests still expose normal network metadata to the CDN. No teacher dashboard or cross-device sync.
