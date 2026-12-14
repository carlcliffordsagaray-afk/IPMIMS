# SRS to screen map

Use this table in the defense to answer: *Show me the SRS requirement behind this screen.* IDs are from the group's SRS. "Mock data" tells you which record or account to open.

| SRS ID | Requirement (short) | Screen / file | Where to see it (mock data) | Status |
|---|---|---|---|---|
| FR-AUTH-001 | Log in with username and password | login.html | Demo accounts in README | Done |
| FR-AUTH-002 | Error on wrong credentials or deactivated account | login.html (states: invalid, empty, locked, deactivated) | Use ea.diaz for deactivated; 5 wrong passwords for the lock | Done |
| FR-AUTH-003 | Log out | Sign out in the sidebar | Any page | Done |
| FR-AUTH-004 | Role-based access (permission matrix) | Sidebar by role (js/app.js), access-denied.html | Open reports.html as ea.santos | Done (client side demo) |
| FR-AUTH-005 | Chancellor and Vice-Chancellor view-only | Management Viewer role: dashboard, projects, documents, reports | chancellor, vice.chancellor | Done |
| FR-AUTH-006 | Create, update, activate, deactivate accounts, assign roles | accounts.html | sa.reyes; 8 accounts | Done |
| FR-PROJ-001 | Create a project record | project-new.html | ea.santos or pe.ramirez | Done |
| FR-PROJ-002 | Required fields; end date not before start date | project-new.html (error states) | Leave fields empty; end before start | Done |
| FR-PROJ-003 | Project Engineer edits any project field | project-edit.html | pe.ramirez > project details > Edit project | Done |
| FR-PROJ-004 | Engineering Aid enters and updates location | project-edit.html (only Location is enabled) | ea.santos | Done |
| FR-PROJ-005 | One status: Not Started, Ongoing, Suspended, Completed | All project lists | Projects 10 (Not Started), 5/7/8/9 (Ongoing), 6 (Suspended), 1-4 (Completed) | Done |
| FR-PROJ-006 | Filter by year and status, search by title | projects.html, dashboard-year.html | Search 'Library'; filter 2024 | Done |
| FR-PROG-001 | Record an update (date, percentage, remarks) | update-progress.html | ea.santos | Done |
| FR-PROG-002 | Percentage 0 to 100 only | update-progress.html (validation) | Enter 150 | Done |
| FR-PROG-003 | New update is For Review; official % unchanged | update-progress.html, project-details.html | Project 7: 72% For Review, official 64% | Done |
| FR-PROG-004 | Validate and record validator and time | review.html; Progress history 'Validated' column | pe.ramirez > Validate | Done |
| FR-PROG-005 | Edit percentage, date, remarks of a wrong update | review.html (Edit row) | pe.ramirez | Done |
| FR-PROG-006 | Return with a required remark | return.html | Project 9: returned update with remark | Done |
| FR-PROG-007 | Latest validated % and date on project details | project-details.html cards | Any project | Done |
| FR-PROG-008 | Updates newest to oldest with status and encoder | project-details.html > Progress history | Project 7 | Done |
| FR-SCHED-001 | Planned activities and dates | schedule.html (Planned activity form) | Project 7 has 4 activities | Done |
| FR-SCHED-002 | Variation order, time extension, work suspension order | schedule.html (condition form) | Project 6 has a suspension order | Done |
| FR-SCHED-003 | Revised end date beside the original | project-details.html > Schedule and conditions | Project 7: 12/31/2026 -> 01/21/2027 | Done |
| FR-SCHED-004 | Completion, turnover, warranty; set Completed | schedule.html (Completion form) | Projects 1-4 have dates | Done |
| FR-DOC-001 | Attach progress photographs to an update | update-progress.html; Photographs tab | Photo name is kept (mock) | Done (mock file) |
| FR-DOC-002 | Upload a document to a project | documents.html | ea.santos | Done (mock file) |
| FR-DOC-003 | 9 controlled document types | documents.html (Document type list) | Pick a type | Done |
| FR-DOC-004 | PDF, JPG, PNG, DOCX, XLSX up to 10 MB | documents.html, update-progress.html | Choose a .txt file | Done |
| FR-DOC-005 | View and download documents | documents.html, project details > Documents | View shows a mock file notice | Partly (no real file) |
| FR-DASH-001 | List of project years with counts | dashboard.html | 2024, 2025, 2026 | Done |
| FR-DASH-002 | Projects of a year with status and latest validated % | dashboard-year.html | Open year 2026 | Done |
| FR-DASH-003 | Project details (percentage, status, location, schedule, conditions, photos, documents) | project-details.html | Project 7 | Done |
| FR-DASH-004 | Summary counts by status | dashboard.html (4 cards) | Counts change after Complete | Done |
| FR-DASH-005 | Update action only for Engineering Aid and Project Engineer | project-details.html buttons | Compare ea.santos, pe.ramirez, mv.cruz | Done |
| FR-REP-001 | Project accomplishment report | reports.html | pe.ramirez | Done |
| FR-REP-002 | Yearly summary report | reports.html | Year 2026 | Done |
| FR-REP-003 | Only validated updates in reports | reports.html | Project 7 report excludes the 72% update | Done |
| FR-REP-004 | Reports only for Project Engineer and Management Viewer | Sidebar and access control | Open as ea.santos | Done |
| FR-REP-005 | Save report as PDF | reports.html > Save as PDF | Browser print > Save as PDF | Done |
| FR-LOG-001 | Log user, action, record, timestamp | log-history.html | Any action adds an entry | Done |
| FR-LOG-002 | Project Engineer and System Administrator view and filter log by date and user | log-history.html | pe.ramirez, sa.reyes | Done |
| NFR-USA-001 / NFR-CMP-002 | Desktop and mobile, 360 px to 1920 px | css/styles.css (responsive rules, mobile menu) | Resize the browser | Done |
| NFR-USA-002 | Clear success and error messages | Banners on every form | Any form | Done |
| NFR-SEC-001 | Login required before any other page | js/app.js guard | Open dashboard.html without login | Done |
| NFR-SEC-005 | 8-char alphanumeric password, 30-min timeout, 15-min lockout after 5 failures | accounts.html, login.html, js/app.js | See README | Done (client side demo) |
| NFR-PRI-002 | Users see only what their role allows | Sidebar and access control | All roles | Done |
| NFR-DAT-001 | Reject empty or out-of-range input | All forms | Any form | Done |
| NFR-DAT-002 | Same latest validated % everywhere | IP.vpct() in js/mock.js used by every screen | Validate an update, check dashboard and report | Done |
| NFR-DAT-003 | Every Add, Edit, Validate, Return is logged | IP.addLog() in js/mock.js | Log History | Done (simulated) |
| NFR-SEC-002/003/004/006, NFR-REL-002, NFR-DAT-004, NFR-PER-* | Server-side permission checks, password hashing, SQL safety, atomic saves, keys, performance | Back end | Not part of the frontend-only scope. HTTPS comes from Vercel. | N/A |

Mock data lives in `js/mock.js`: 10 projects (2024 to 2026), 26 updates (Validated, For Review, Returned), 11 planned activities, 2 conditions, documents, 8 accounts in 4 roles, a log, and notices.
