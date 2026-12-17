# Project review list

Every project card on the original site was compared with its GitHub repository (README, dependency list, homepage).

## A. Featured as case studies (verifiable)
| Project | Evidence used | Still needed from you |
| --- | --- | --- |
| CampOrder (`Camp_Order_App`) | Detailed README: Expo, tRPC, Drizzle/MySQL, Paystack, Africa's Talking. The README says it is a preview with sample data, not a live marketplace, and the site says the same | Your exact role, screenshots |
| SUKUU School API (`sm`) | README API docs: auth, students, employees, exams, payroll | Role; see the **security note** below |
| Danny Cookery | Figma file you linked; design scope from your original text | Screenshot (the original image path only worked on Lovable) |
| Attendance System (`presence-aware-checkin-system`) | README: register, login, password update, Helmet, rate limiting; roadmap lists what is not built | Live demo URL if it should be linked; role |

## B. Listed as short "workshop" entries (stack only, no feature claims)
Noble Express Courier Services, POS and POS-FE, LabManager, Pharmageorge Chemist Ltd, ElhananCOML, HeartSync, Flawless by Ina, SMS dashboard.
Their READMEs are boilerplate or missing, so only the repository link and dependency-verified stack are shown.
**Questions:** what does each one do, who is it for, and which features did you build? I can turn any of these into a full case study.

## C. Original cards whose claims the code does **not** support (rewritten or removed)
| Original card | Claim on old site | What the repo shows |
| --- | --- | --- |
| HeartSync | Healthcare monitoring with WebRTC and Firebase | Lovable-generated React app; no WebRTC or Firebase dependency |
| Flawless by Ina | Next.js, Stripe, Supabase e-commerce | Vite/React app; no Next.js, Stripe or Supabase dependency |
| SMS Service Platform (`sms`) | Bulk SMS with Twilio and MongoDB | Create React App with FullCalendar and Chart.js; no Twilio |
| Presence-Aware Check-in | Real-time presence detection, Socket.io | README describes login and security only; attendance marking is on the roadmap |
| School Management System (`sm`) | PHP front end with parent communication | Node/Express/MongoDB API |
| ElhananCOML | User authentication, real-time updates | Static HTML pages plus a PHP mail script |
| PGChem | Chemical database with molecular visualisation | No README or manifest to support this |
| PharmageE | Pharmacy management with inventory and prescriptions | README describes a pharmacy website |

## D. Linked on the old site but not publicly reachable (kept for your review, not shown)
Instant LoanFlow (`instant-loanflow`), Flick Admin Viewer (`flick-admin-viewer`), Attendance API (`attendane-api`), Owner Empire Hub (`owner-empire-hub`),
iPad Unlock Beacon (`ipad-unlock-beacon`), School Flow Dynamo UI (`school-flow-dynamo-ui`), Heavens Collection (`heavenscollection`).
They return 404 publicly (private, renamed or deleted). If they are private, tell me what each does and I can present them as case studies without a source link.

## E. Newer repos not yet featured
Nexus-SMS has no README or detectable code; `chatbot-backend` and others were not part of this brief. Tell me which of these you want showcased.

## Security note (please act on this first)
The README of the public `sm` repository contains a database connection string with a username and password in plain text.
Treat that password as compromised: **rotate it in MongoDB Atlas now**, then remove it from the README. Deleting the text is not enough because it remains in git history; rewrite the history or make the repo private.
The case study intentionally does not link that repository.
