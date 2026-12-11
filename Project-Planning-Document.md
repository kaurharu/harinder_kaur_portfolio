# Project Planning Document
## Harinder_Kaur's_Website: Personal Professional Website

| Item | Detail |
|---|---|
| Project | Harinder_Kaur's_Website |
| Prepared by | Harinder Kaur (Developer) |
| Document version | 1.0 |
| Date | 11 December 2026 |
| Planned start | 10 December 2026 |
| Target completion | 16 December 2026 (before 17 December) |
| Status | Planning |

---

## 1. Introduction

I am building a personal professional website that works as my online CV. It will present my education, experience, skills and projects to employers and recruiters, and it will also be a full-stack project that shows my own development and testing skills.

My background combines a Bachelor of Technology in Computer Science, a Master of Information Technology (Software Development), and current work in User Acceptance Testing (UAT), regression testing and knowledge base writing. My goal is to become a full-stack developer who also brings strong testing and planning skills. This project lets me apply all three to a product I plan, design, build, test and maintain myself.

### 1.1 Project objectives

| No. | Objective | How I will measure it |
|---|---|---|
| O1 | Present my professional profile clearly to employers | All CV sections are complete and accurate |
| O2 | Create a professional, modern and techy look with smooth animations | The design matches my look-and-feel requirements on desktop and mobile |
| O3 | Collect useful, optional feedback and hiring interest from employers | The employer form stores responses in the database |
| O4 | Keep all collected data private to me | No stored data can be viewed on the public website |
| O5 | Show that I can apply the full SDLC to a real project | Every stage in this plan produces its documents and outputs |

---

## 2. My SDLC approach

I will follow the seven SDLC stages in order, but I will build and test the website in **small increments** (an iterative approach). Each feature is designed, built and tested before I start the next one. This suits a one-person project where I am learning as I build, and it lets me catch problems early.

```mermaid
flowchart TB
    A[1. Planning] --> B[2. Requirements<br/>Analysis]
    B --> C[3. System<br/>Design]
    C --> D[4. Implementation]
    D --> E[5. Testing]
    E --> F[6. Deployment]
    F --> G[7. Maintenance]
    E -- defect found --> D
    G -- new change --> B
```

| Stage | Main question it answers | Main output |
|---|---|---|
| 1. Planning | Why am I building this, and how will I manage it? | This planning document |
| 2. Requirements Analysis | What must the website do? | Requirements specification |
| 3. System Design | How will it look and how will the parts fit together? | Design document and page layouts |
| 4. Implementation | How do I build it? | Working website code |
| 5. Testing | Does it work as required? | Test cases and test summary report |
| 6. Deployment | How does it go live? | Live website on my domain |
| 7. Maintenance | How do I keep it current? | Updated content and a change log |

I am going to build and manage this project on GitHub.

---

## 3. Stage 1: Planning

### 3.1 Scope

| In scope | Out of scope |
|---|---|
| CV sections: About, Education, Experience, Skills, Projects, Certifications, Contact | Appointment or call booking (removed from scope) |
| Automatic age calculation from my date of birth | Referee or reference details |
| Festival greeting pop-ups | Personal details that are not professional, such as marital status |
| Private visitor tracking (unique visitors and visit counts) | Showing any collected data on the public website |
| Optional employer feedback and hiring-interest form | Visitor accounts or logins |
| A private view for me to read stored data | Payments, blog or chat |
| My own photos and GIFs, animations, responsive layout | |

### 3.2 Stakeholders

| Stakeholder | Interest in the project |
|---|---|
| Me (developer and owner) | A professional online profile and a portfolio project that proves my skills |
| Employers and recruiters | A quick, clear view of my profile; a simple way to share feedback or hiring interest |
| General visitors | Learning about my background |

### 3.3 Roles and responsibilities

I am the only person on this project, so I hold every role. Listing them separately helps me switch mindset at each stage.

| Role | My responsibilities |
|---|---|
| Project manager | Plan the stages, track the timeline, manage risks |
| Business analyst | Gather and document requirements |
| Designer | Create page layouts, colours, fonts and animation style |
| Developer | Build the front end, back end and database |
| Tester | Write and run test cases, log and retest defects, run regression and UAT |
| Content owner | Write and update all CV content |

### 3.4 Tools and technologies

| Area | Tool | Purpose |
|---|---|---|
| Front end | React | Build the website pages and components |
| Styling and animation | CSS and Framer Motion (free, open-source React animation library) | Techy look, scroll and hover effects, page transitions |
| Back end | Node.js with Express (free, open-source) | Receive form data and save it safely |
| Database | PostgreSQL (running in Docker on my laptop during development) | Store visitor and employer form data |
| Code editor | Visual Studio Code | Write and run the code |
| Version control | Git, with the project on GitHub | Track every change |
| Testing | Vitest and the Node.js test runner (automated), Postman free plan (back-end checks), Lighthouse in Chrome (speed and accessibility) | Automated and manual testing |
| Hosting | Vercel free plan (website), Render free plan (back end), Neon free plan (online PostgreSQL database) | Publish the website and keep the live data private |
| Domain | harinderkaur.dev (planned; availability checked at purchase) | My own web address, bought at deployment. This is the only paid item, a small yearly fee. |

### 3.5 Timeline (proposed)

I plan to complete the first version before 17 December 2026, working from 10 December 2026 to 16 December 2026. Testing runs alongside development for each increment.

| Stage / task | Thu 10 Dec | Fri 11 Dec | Sat 12 Dec | Sun 13 Dec | Mon 14 Dec | Tue 15 Dec | Wed 16 Dec |
|---|---|---|---|---|---|---|---|
| 1. Planning | ■ | | | | | | |
| 2. Requirements Analysis | | ■ | | | | | |
| 3. System Design | | | ■ | | | | |
| 4. Implementation | | | | ■ | ■ | | |
| 5. Testing (each increment) | | | | ■ | ■ | | |
| 5. Testing (final regression and UAT) | | | | | | ■ | |
| 6. Deployment | | | | | | | ■ |
| 7. Maintenance | | | | | | | from 17 Dec → |

### 3.6 Milestones

| Milestone | Completed when | Target date |
|---|---|---|
| M1 Plan approved | This document is final | 10 December 2026 |
| M2 Requirements signed off | Requirements specification is reviewed and final | 11 December 2026 |
| M3 Design signed off | Page layouts, style guide and data design are final | 12 December 2026 |
| M4 Core website built | All CV sections work on desktop and mobile | 13 December 2026 |
| M5 All features built | Festival pop-ups, age, visitor tracking and employer form work | 14 December 2026 |
| M6 Testing complete | No open critical or high defects; UAT passed | 15 December 2026 |
| M7 Website live | Site is published on harinderkaur.dev | 16 December 2026 |

### 3.7 Risks

| No. | Risk | Likelihood | Impact | How I will manage it |
|---|---|---|---|---|
| R1 | Employer data becomes visible to the public | Low | High | The public website can only save data, never read it. Only my private view can read data. |
| R2 | Passwords or personal data are uploaded with the code | Medium | High | Keep secrets in local settings files that are never uploaded; check before every upload |
| R3 | The deadline (before 17 December) is tight alongside work | High | Medium | Build the core CV sections first; if time runs short, move lower-priority features to the next version and keep the 16 December release |
| R4 | New React skills slow down development | Medium | Medium | Learn each concept when it is needed; keep features simple first |
| R5 | Festival dates change every year (lunar calendar) | High | Low | Keep festival dates in one yearly table that I update each December |
| R6 | Large GIFs make the site slow | Medium | Medium | Limit file sizes and test page speed before going live |
| R7 | Free plan limits change, or the free back end is slow to wake after being idle | Medium | Low | Check plan limits before deployment; keep the site easy to move to another host |

---

## 4. Stage 2: Requirements Analysis

In this stage I turn my goals into clear, testable requirements. Each requirement has an ID so I can link it to a test case later.

### 4.1 Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Show my profile sections: About, Education, Experience, Skills, Projects, Certifications, Contact | Must |
| FR-02 | Show my professional photo and selected GIFs | Must |
| FR-03 | Calculate and show my age automatically from my date of birth, without showing the date of birth | Must |
| FR-04 | Show a greeting pop-up on festival days: Diwali, Christmas, Eid, Holi, Gudi Padwa, Pongal, Onam, Ganesh Chaturthi, Navratri, Raksha Bandhan and Baisakhi | Must |
| FR-05 | Use a yearly date table for festivals whose dates change each year | Must |
| FR-06 | Record each unique visitor and how many times they visit, without storing names or IP addresses | Must |
| FR-07 | Provide an employer form with three optional questions: important skills today; which skills align with mine; which skills I should develop next | Must |
| FR-08 | Allow an optional email address; give every response an anonymous ID | Must |
| FR-09 | Let an employer mark interest in my profile and send only their email | Must |
| FR-10 | Allow optional hiring details: role, company name, duties, and a link to the job description | Must |
| FR-11 | Make every employer form field optional, but prevent sending a completely empty form | Must |
| FR-12 | Provide a private view, available only to me, to read visitor and employer data | Must |
| FR-13 | Provide navigation that works on desktop and mobile | Must |

### 4.2 Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Privacy | No visitor or employer data is shown on the public website |
| NFR-02 | Privacy | Only the minimum data is stored; email only if the employer chooses to give it |
| NFR-03 | Security | All data is checked before saving; the site uses HTTPS when live |
| NFR-04 | Performance | The home page loads quickly on desktop and mobile (Lighthouse performance score of 90 or more) |
| NFR-05 | Accessibility | Text has good contrast, images have descriptions, and the site works with a keyboard |
| NFR-06 | Responsiveness | The layout works from small phones to large desktop screens |
| NFR-07 | Usability | Animations are smooth and short, and reduced for users who turn motion off |
| NFR-08 | Maintainability | CV content and festival dates can be updated in one place each |

### 4.3 Website content sections

| Section | Content source |
|---|---|
| Hero | My name, professional title "Web Developer \| Tester \| Teacher \| Business Analyst \| QA", photo, short tagline |
| About | Short professional summary and my age |
| Education | Bachelor of Technology (Computer Science), Master of Information Technology (Software Development), Graduate Diploma in Early Childhood Education, Professional Year |
| Experience | Current internship at Polymorphic Solutions Pty Ltd, Brisbane (UAT, bug reporting, regression and confirmation testing, knowledge base writing), and all my previous roles |
| Skills | Technical, testing and professional skills from my resume |
| Projects | Selected university and personal projects |
| Certifications | Certifications and training from my resume |
| Contact | My professional contact links |
| Employer form | The optional form described in FR-07 to FR-11 |

### 4.4 Stage outputs

| Output | Description |
|---|---|
| Requirements specification | Full list of functional and non-functional requirements with acceptance criteria |
| Content document | Final wording for each website section |
| Traceability table | Links each requirement to its test cases |

---

## 5. Stage 3: System Design

### 5.1 System architecture

The website has four parts. The public website never connects to the database directly. A small back end checks and saves form data, and only my private view can read it.

```mermaid
flowchart LR
    V[Visitor or employer<br/>in a web browser] --> W[React website<br/>on Vercel]
    W -- form data --> A[Back end on Render<br/>checks and saves only]
    A -- save --> D[(PostgreSQL<br/>on Neon)]
    P[My private view<br/>on my laptop] -- read --> D
```

| Component | Responsibility | Can read stored data? |
|---|---|---|
| React website | Shows my profile, animations, age and festival pop-ups; sends form data | No |
| Back end | Checks form data and saves it | No (save only) |
| PostgreSQL database | Stores visitor and employer data | Holds the data |
| Private view | Lets me review stored data | Yes, only me |

### 5.2 Page structure

```mermaid
flowchart LR
    H[Home page] --> S1[Hero]
    H --> S2[About]
    H --> S3[Education]
    H --> S4[Experience]
    H --> S5[Skills]
    H --> S6[Projects]
    H --> S7[Certifications]
    H --> S8[Contact]
    H --> E[Employer page<br/>optional form]
    H -.-> F[Festival pop-up<br/>on festival days]
```

### 5.3 Data design

| Table | What it stores | Personal data |
|---|---|---|
| Visitors | A random visitor ID, visit count, first and last visit time | None |
| Employer responses | Anonymous ID, answers to the three questions, interest flag, optional email, optional role, company, duties and job link, date sent | Email only if given |
| Festival dates | Festival name, year, start date and end date | None |

### 5.4 Look and feel

| Element | Design decision |
|---|---|
| Style | Professional and techy: dark background, neon accent colours, subtle grid or circuit pattern |
| Typography | Inter for text and JetBrains Mono for techy details (both free Google Fonts) |
| Animation | Typing effect in the hero, scroll reveals, hover effects, smooth page transitions |
| Images | My professional photo and my own GIFs |
| Layout | Single-column on phones, multi-column on larger screens |

### 5.5 Stage outputs

| Output | Description |
|---|---|
| Page layouts | A sketch of each page and the pop-up |
| Style guide | Colours, fonts, spacing and animation rules |
| Data design | Tables, fields and relationships |

---

## 6. Stage 4: Implementation

I will build the website in increments. Each increment is tested before the next one starts.

| Increment | What I build | Requirements covered |
|---|---|---|
| 1 | Project structure, local database in Docker, data tables | FR-06, FR-12 (foundation) |
| 2 | Profile sections and navigation | FR-01, FR-13 |
| 3 | Visual style, animations, photo and GIFs, mobile layout | FR-02, NFR-05 to NFR-07 |
| 4 | Automatic age and festival pop-ups | FR-03 to FR-05 |
| 5 | Back end and private visitor tracking | FR-06, NFR-01 to NFR-03 |
| 6 | Employer form | FR-07 to FR-11 |
| 7 | Private data view | FR-12 |

### 6.1 Implementation principles

| Principle | Why |
|---|---|
| Keep all CV text in one content file | Content can change without touching the layout |
| Build small, reusable components | Easier to test and maintain |
| Never store secrets in the code | Protects my database and data |
| Check every input on the back end | Protects against bad or harmful data |

---

## 7. Stage 5: Testing

My testing follows the same increments as development. I use my UAT, regression and confirmation testing experience throughout.

### 7.1 Test levels

| Level | What I test | When |
|---|---|---|
| Unit testing | Age calculation, festival date lookup, form input checks | During each increment |
| Integration testing | The website, back end and database working together | After increments 5 to 7 |
| System testing | Complete user journeys on desktop and mobile | Before deployment |
| Regression testing | Earlier features still work after each change | After every increment |
| Confirmation testing | Each fixed defect is retested | After every fix |
| User acceptance testing (UAT) | The website meets my requirements as the owner | Before deployment |

### 7.2 Sample test cases

| Test ID | Requirement | Test | Expected result |
|---|---|---|---|
| TC-01 | FR-03 | Check age on the day before and on my birthday | Age increases on the birthday |
| TC-02 | FR-04 | Open the site on a festival date in the date table | Correct greeting pop-up appears |
| TC-03 | FR-05 | Open the site in a year with no festival dates | No pop-up and no error |
| TC-04 | FR-11 | Try to send an empty employer form | Form cannot be sent |
| TC-05 | FR-08 | Send only an answer to question 1 | Response saved with an anonymous ID |
| TC-06 | FR-09 | Tick interest and enter only an email | Response saved with interest marked |
| TC-07 | FR-10 | Enter an incomplete job link | Clear message shown; nothing saved |
| TC-08 | NFR-01 | Try to open stored data from the public website | Not possible |
| TC-09 | NFR-06 | View every section on a phone screen | Layout fits with no sideways scrolling |

### 7.3 Entry and exit criteria

| Criteria | Details |
|---|---|
| Entry | The increment is built and its requirements have acceptance criteria |
| Exit | All "Must" requirements pass, no open critical or high defects, and UAT is complete |

### 7.4 Defect severity

| Severity | Example | Action |
|---|---|---|
| Critical | Stored data visible to the public | Fix immediately; no release |
| High | Employer form cannot be sent | Fix before release |
| Medium | Festival pop-up shows on the wrong day | Fix in the next increment |
| Low | Small visual issue | Fix when time allows |

---

## 8. Stage 6: Deployment

| Step | Activity |
|---|---|
| 1 | Create free accounts on Vercel (website), Render (back end) and Neon (online database) |
| 2 | Check that harinderkaur.dev is available and buy it (or the closest available alternative based on my name) |
| 3 | Set private settings (database password and similar) on the hosting platform, never in the code |
| 4 | Publish the website and back end |
| 5 | Connect the domain and confirm the site uses HTTPS |
| 6 | Run a final check on the live site: every section, the employer form, privacy checks, phone and desktop |

### 8.1 Domain name checklist

| Check | Reason |
|---|---|
| Short, professional and easy to spell | Easy for employers to remember and type |
| Based on my name | Builds my personal brand |
| Clear ending: .dev preferred, with .com as an alternative | Looks professional |
| Renewal price checked, not only the first-year price | Avoids surprise costs |
| Privacy protection for the owner's details | Keeps my personal details out of public records |

---

## 9. Stage 7: Maintenance

| Activity | How often |
|---|---|
| Update experience, skills and projects | When something changes |
| Add next year's festival dates | Every December |
| Review employer responses privately | Weekly |
| Back up the database | Monthly |
| Delete old data I no longer need | After 24 months |
| Recheck speed, accessibility and links | Every 3 months |
| Record each change in a change log | Every update |

---

## 10. Next step

My next step is to complete Stage 2 by writing the full requirements specification for Harinder_Kaur's_Website.
