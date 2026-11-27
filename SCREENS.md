# MySkillBridge Static Demo: Screen Inventory

This document defines the screens and clickable paths for the GitHub Pages demo. It uses sample content and sample images only. Login, registration, portfolio uploads, applications, project actions, submissions, and feedback are simulated; there is no backend, real account, database, or photo upload.

Photography and small or medium-sized fashion retailers are the initial sample category and market. Category names and category-specific labels should come from configurable data so the demo can later represent other professions.

## Shared entry and navigation

| ID | Screen | Main content and clickable actions |
|---|---|---|
| S01 | Welcome / role choice | MySkillBridge introduction; choose **I'm a professional** or **I'm a business**; links to demo explanation. |
| S02 | Demo guide | Explains that the site is a clickable sample-data demo; links back to role choice or directly into either role's flow. |
| S03 | Professional sign in (simulated) | Sample sign-in form and **Continue as demo professional** action; links to professional dashboard and registration. |
| S04 | Professional registration (simulated) | Sample registration form, category selector initially set to Photography, and **Create demo profile** action; links to profile setup. |
| S05 | Business sign in (simulated) | Sample sign-in form and **Continue as demo business** action; links to business dashboard and registration. |
| S06 | Business registration (simulated) | Sample business registration form and **Create demo business** action; links to business profile setup. |

## Photographer / professional screens

| ID | Screen | Main content and clickable actions |
|---|---|---|
| P01 | Professional profile setup (simulated) | Sample name, location, introduction, category, specialities, and experience; **Save sample profile** opens dashboard. |
| P02 | Professional dashboard | Profile summary, portfolio preview, separate skill and performance ratings, assessment status, applications, available projects, and completed-project summary; links to each section. |
| P03 | My profile | Professional information, category and specialities, experience, assessment summary, project history, and links to edit sample profile or portfolio. |
| P04 | Portfolio | Sample image gallery with titles/descriptions and category-based grouping; image cards open portfolio item detail; simulated **Add work** opens upload simulation. |
| P05 | Portfolio item detail | Larger sample image, description, category tag, and return-to-portfolio/profile links. |
| P06 | Add portfolio work (simulated) | Demonstrates an upload form and sample image selection; **Add sample item** updates the displayed demo state or confirms the simulated action; no real upload. |
| P07 | Skill assessment | Skill rating shown separately from performance; results and evidence for portfolio assessment, practical skills test, and mentor review; links to each component detail. |
| P08 | Assessment component detail | Sample criteria, evaluator notes, and outcome for the selected portfolio, practical test, or mentor review; links back to skill assessment. |
| P09 | Browse projects | Sample open photography opportunities with filters/search presentation; project cards open project detail. |
| P10 | Project detail | Project description, requirements, deliverables, deadline, business information, and status; **Apply** opens application simulation. |
| P11 | Apply to project (simulated) | Sample introduction/application form; **Submit sample application** confirms the simulated application and opens application detail. |
| P12 | My applications | Sample application list with statuses; each item opens application detail and links back to its project. |
| P13 | Application detail | Application status, project summary, sample message, and (when applicable) selection outcome; links to project or applications list. |
| P14 | Active project / work submission | Selected project brief, milestones/status, and sample submission form; **Submit sample work** opens submission confirmation. |
| P15 | Submission confirmation | Shows the sample submitted work state and next step for business review; links to project detail and project history. |
| P16 | Project history and feedback | Completed project list, performance rating or insufficient-history message, and sample feedback; project items open completed project detail. |
| P17 | Completed project detail | Project outcome, deliverables summary, client feedback, performance evidence, and action to leave business feedback. |
| P18 | Leave business feedback (simulated) | Sample feedback form for the business; **Submit sample feedback** confirms and returns to completed project detail. |

## Fashion retailer / business screens

| ID | Screen | Main content and clickable actions |
|---|---|---|
| B01 | Business profile setup (simulated) | Sample business name, location, description, and fashion-retail context; **Save sample profile** opens business dashboard. |
| B02 | Business dashboard | Business profile summary, active project cards, applications awaiting review, photographer discovery, and completed-project items; links to each section. |
| B03 | Business profile | Sample business information and links to edit sample profile, manage projects, or browse professionals. |
| B04 | Create project (simulated) | Project title, description, photography requirements, deliverables, deadline, instructions, and status; **Publish sample project** confirms and opens project detail. |
| B05 | Manage projects | Sample draft, open, in-progress, and completed project list; project cards open business project detail. |
| B06 | Business project detail | Requirements, status, applications, selected professional (if any), and links to edit sample project, review applicants, or view submission. |
| B07 | Browse professionals | Sample professional directory with configurable category and speciality filters; profile cards open professional profile. |
| B08 | Professional profile (business view) | Professional introduction, category, specialities, portfolio preview, skill rating, performance rating/history state, assessment details, and project history; links to portfolio and invite/applicant review where relevant. |
| B09 | Professional portfolio (business view) | Sample gallery for the selected professional; image cards open item detail; links back to professional profile. |
| B10 | Portfolio item detail (business view) | Sample image, title, description, and category; links back to the professional portfolio/profile. |
| B11 | Review applications | Applicants for a selected project with profile summaries and links to application detail and professional profile. |
| B12 | Application detail (business view) | Applicant's message, relevant profile and portfolio links, and **Select professional** action; selection is simulated and leads to selection confirmation. |
| B13 | Selection confirmation | Shows the selected sample professional and project; links to project detail and active project workflow. |
| B14 | Review submitted work | Sample submission and project context; links to professional profile and completed-project decision/feedback. |
| B15 | Complete project and give feedback (simulated) | Sample delivery review, client feedback form, and performance criteria such as quality, deadlines, communication, conduct, reliability; **Complete and submit feedback** opens completion confirmation. |
| B16 | Project completion confirmation | Displays completed sample project, recorded feedback, and professional's separate skill/performance information; links to project history and dashboard. |
| B17 | Business project history | Completed projects and feedback records; each project opens completed project detail. |
| B18 | Completed project detail (business view) | Final project record, selected professional, submission summary, and feedback; links to professional profile and project history. |

## Clickable paths

### Entry and role paths

- **S01 → S03 → S04 → P01 → P02**: professional demo entry, simulated sign-in or registration, then dashboard.
- **S01 → S05 → S06 → B01 → B02**: business demo entry, simulated sign-in or registration, then dashboard.
- **S01 ↔ S02**: open/close the demo guide. S02 also links to either role entry.
- Persistent role navigation returns to the relevant dashboard and opens the role's profile, work/project discovery, and history sections.

### Photographer / professional path

- **P02 → P03 → P04 → P05**: inspect profile and portfolio items; **P04 → P06 → P04** demonstrates adding sample work.
- **P02 → P07 → P08 → P07**: inspect the two distinct ratings and all three assessment components.
- **P02 → P09 → P10 → P11 → P13 → P12**: discover a project, inspect it, submit a sample application, and track it.
- **P12/P13 → P10**: return to the opportunity details associated with an application.
- For a selected application: **P13 → P14 → P15 → P16 → P17 → P18 → P17**: follow the simulated selected-project, work-submission, completion, and feedback lifecycle.
- **P02 → P16 → P17**: review completed projects and performance history. If there are no completed sample projects, show “No recorded project history” or “Insufficient performance data,” not a low performance score.

### Fashion retailer / business path

- **B02 → B03**: inspect the business profile; **B02 → B04 → B06**: create and publish a sample project.
- **B02 → B05 → B06 → B11 → B12 → B13**: manage a project, review applicants, inspect an applicant, and simulate selection.
- **B02 → B07 → B08 → B09 → B10**: discover professionals and inspect their profiles and portfolio work; links return to B08/B07.
- **B13 → B06 → B14 → B15 → B16 → B18**: view project progress and sample submitted work, then record completion and feedback.
- **B02 → B17 → B18**: review completed project history and its professional record.

## Navigation and content rules

- Every screen has a clear route back to its parent/list screen and a dashboard link for its role.
- Role navigation keeps professional and business journeys distinct while allowing both to inspect the same sample project or professional where relevant.
- Keep **Skill rating** and **Performance rating** visibly separate on dashboards and profiles. Skill evidence comes from portfolio assessment, practical testing, and mentor review. Performance evidence comes from real project delivery and feedback.
- Use an explicit no-history/insufficient-data state when a sample professional has no completed projects.
- Category labels, specialities, assessment labels, portfolio groupings, and relevant project terminology are data-driven. Photography remains the initial sample category; the screen structure should not assume it is the only category.
- All forms and actions are illustrative interactions backed by sample/demo state only. No real authentication, persistence, image upload, or server action is implied.
