# System Design Document
## Harinder_Kaur's_Website

| Item | Detail |
|---|---|
| Project | Harinder_Kaur's_Website |
| Document | System Design Document (Design Requirement Document) |
| Prepared by | Harinder Kaur |
| Version | 1.0 |
| Date | 12 December 2026 |
| SDLC stage | Stage 3: System Design |
| Based on | Software Requirements Specification v1.0 and my approved website mockups |

---

## 1. Introduction

### 1.1 Purpose

This document describes how I will build my website. It turns the requirements in my SRS into a concrete design: the structure of the system, the pages and components, the visual style, the database, the back-end API and the main user flows. I follow it during implementation, and I use it to check that every requirement has a matching design decision.

### 1.2 Design inputs

| Input | How I use it |
|---|---|
| Software Requirements Specification v1.0 | The functional and non-functional requirements this design must meet |
| Website mockups (stored in `docs/03-design/mockups`) | The approved layout, colours, content order and pop-up designs |
| My photos and CV file | The images and download used on the website |

### 1.3 Design principles

| Principle | What it means for my website |
|---|---|
| Privacy first | The public website can save data but never read it back |
| Content separate from layout | All CV text, photos and special-day dates live in content files, so I can update them without changing code |
| Simple and reliable | If the back end is down, the CV still loads |
| Accessible by default | Real buttons and links, readable contrast, keyboard support and reduced motion |
| Mobile friendly | Every section works from 360 px phones to 1920 px desktops |

---

## 2. System Architecture

### 2.1 Architecture overview

```mermaid
flowchart LR
    V[Visitor's browser] -->|HTTPS| FE[Front end<br/>React + Vite<br/>on Vercel]
    FE -->|POST visits and<br/>responses as JSON| BE[Back end API<br/>Node.js + Express<br/>on Render]
    BE -->|INSERT / UPDATE only| DB[(PostgreSQL<br/>on Neon)]
    PV[Private data view<br/>my laptop only] -->|SELECT read| DB
```

### 2.2 Components

| Component | Technology | Hosted on | Responsibility | Can read stored data? |
|---|---|---|---|---|
| Front end | React, Vite, React Router, Framer Motion | Vercel | Shows my CV, animations, pop-ups and the employer form | No |
| Back end API | Node.js, Express | Render | Checks and saves visits and employer responses | No |
| Database | PostgreSQL | Neon (live), Docker (development) | Stores visitor and employer data | Holds the data |
| Private data view | Node.js script with a simple local page | My laptop | Shows stored data after I enter my password | Yes, only me |

### 2.3 Environments

| Environment | Front end | Back end | Database |
|---|---|---|---|
| Development | `npm run dev` on my laptop | Express on my laptop | PostgreSQL in Docker |
| Production | Vercel | Render | Neon |

Secrets such as the database connection string and my private-view password are stored in environment settings, never in the code (NFR-04).

---

## 3. Website Structure

### 3.1 Page map

```mermaid
flowchart TB
    H["/ (Home page)<br/>all CV sections"] --> F["/hiring<br/>Are you hiring? form"]
    F --> H
    H -.-> P["Special-day pop-up<br/>(shown over the Home page)"]
    X["Any unknown address"] --> N["404 page<br/>link back to Home"]
    N --> H
```

| Route | Page | Requirements |
|---|---|---|
| `/` | Home page with every CV section | FR-01 to FR-14 |
| `/hiring` | "Are you hiring?" employer form | FR-28 to FR-38 |
| `*` | Friendly "page not found" page | FR-46 |

### 3.2 Home page sections (in order)

| Order | Section | Content | Requirements |
|---|---|---|---|
| 1 | Header (sticky) | My name on the left; links to About, Education, Experience, Skills, Projects, Certifications, Beyond work and Contact | FR-44 |
| 2 | Hero | My round photo; beside it "Hello, I'm", my name, my title, my tagline, and the Download CV, Get in touch and Are you hiring? buttons | FR-02, FR-13 |
| 3 | About me | My professional summary and my languages | FR-03 |
| 4 | Education | A timeline of six entries, newest first | FR-04 |
| 5 | Experience | A card for each of eight roles, newest first, with main duties | FR-05 |
| 6 | Skills | Eight skill groups shown as tags | FR-06 |
| 7 | Projects | Four featured project cards and a line listing my earlier projects | FR-07 |
| 8 | Certifications | Three cards, with ISTQB marked "In progress" | FR-08 |
| 9 | Beyond work | Six photo frames in two rows of three: Art, Reading, Festivals, Cooking, Dance, and History, politics and world news | FR-03 |
| 10 | Contact | My email, LinkedIn and GitHub | FR-09 |
| 11 | Footer | © 2026 Harinder Kaur · Website designed and built by Harinder Kaur | — |

### 3.3 Layout rules

| Rule | Design |
|---|---|
| Content width | Maximum 1200 px, centred, with 24 px side padding |
| Header | Sticky at the top of the screen while scrolling, so visitors can jump to any section |
| Section anchors | Each section has an ID; links scroll smoothly and stop below the sticky header |
| Section backgrounds | Alternate between the main background and a slightly lighter band to separate sections |
| Grids | Cards use CSS Grid and wrap automatically to fewer columns on smaller screens |

### 3.4 Responsive behaviour

| Screen width | Behaviour |
|---|---|
| 1024 px and wider | Full layout: photo beside the intro, multi-column grids, all menu links visible |
| 768 px to 1023 px | Grids drop to two columns; menu links wrap |
| Below 768 px | Single column; photo above the intro; menu becomes a menu button (FR-44) |

---

## 4. Visual Design

### 4.1 Colour palette

| Name | Hex | Used for |
|---|---|---|
| Background | `#0B1020` | Main page background |
| Band | `#0E1528` | Alternating section background |
| Surface | `#121A2E` | Cards and form panels |
| Border | `#1F2A44` | Card and section borders |
| Text | `#E6EDF7` | Headings and main text |
| Muted text | `#9AA8BF` | Dates, labels and helper text |
| Accent (cyan) | `#22D3EE` | Primary buttons, links on hover, highlights |
| Accent 2 (purple) | `#A78BFA` | Secondary highlights, title dividers, "In progress" badge |
| Festival gold | `#FBBF24` | Accent for festival pop-ups such as Diwali |

All text colours meet WCAG 2.2 AA contrast on their backgrounds (NFR-11). The colours are defined once as CSS variables, so I can change the theme in one place.

### 4.2 Typography

| Use | Font | Size (desktop) |
|---|---|---|
| My name (hero) | Space Grotesk, bold | 68 px |
| Section headings | Space Grotesk, semi-bold | 44 px |
| Card titles | Space Grotesk, semi-bold | 18 to 22 px |
| Body text | Inter, regular | 16 to 17 px |
| Dates, labels, tags | JetBrains Mono | 12 to 16 px |

All three fonts are free Google Fonts.

### 4.3 Shapes and spacing

| Element | Design |
|---|---|
| Cards | 14 px rounded corners, 1 px border, 24 to 28 px padding |
| Buttons | 10 px rounded corners, at least 44 px tall for easy tapping |
| Profile photo | Circle with a cyan-to-purple gradient ring |
| Beyond work frames | Light "polaroid" frames, slightly tilted, square photos |
| Section spacing | 88 px above and below each section |

### 4.4 Animation

| Animation | Where | Tool |
|---|---|---|
| Typing effect | My title in the hero | Framer Motion |
| Fade and slide in on scroll | Every section and card | Framer Motion |
| Hover lift | Cards and buttons | CSS transitions |
| Straighten and lift | Beyond work frames on hover or tap | CSS transitions |
| Pop-up entrance | Special-day pop-ups | Framer Motion |
| Reduced motion | All large animations turn off when the device asks for reduced motion | CSS media query (NFR-12) |

### 4.5 Images

| Image | Size and format | Location |
|---|---|---|
| Profile photo | Square, at least 800 × 800, PNG or JPG | `public/photos/` |
| Beyond work photos | Square, about 1000 × 1000, JPG under 300 KB | `public/photos/` |
| Pop-up photos and GIFs | Landscape, GIFs 2 MB or smaller (NFR-10) | `public/photos/greetings/` |
| CV download | PDF | `public/cv/Harinder-Kaur-CV.pdf` |

---

## 5. Front-End Design

### 5.1 Component tree

```mermaid
flowchart LR
    App --> Router
    Router --> HomePage
    Router --> HiringPage
    Router --> NotFoundPage
    HomePage --> L1["Header<br/>Hero<br/>About<br/>Education<br/>Experience<br/>Skills"]
    HomePage --> L2["Projects<br/>Certifications<br/>BeyondWork<br/>Contact<br/>Footer<br/>GreetingPopup"]
    HiringPage --> L3["Header<br/>EmployerForm"]
```

### 5.2 Components

| Component | Purpose | Data source |
|---|---|---|
| `Header` | Sticky menu with section links; menu button on phones | Section list in `content.json` |
| `Hero` | Photo, name, title (typing effect), tagline and three buttons | `content.json` |
| `About` | Summary and languages | `content.json` |
| `Education` | Timeline entries | `content.json` |
| `Experience` | Role cards with duties | `content.json` |
| `Skills` | Skill groups as tags | `content.json` |
| `Projects` | Featured project cards and earlier projects | `content.json` |
| `Certifications` | Certification cards with status | `content.json` |
| `BeyondWork` | Six photo frames with captions | `content.json` and `public/photos/` |
| `Contact` | Email, LinkedIn and GitHub links | `content.json` |
| `GreetingPopup` | Checks today's date and shows the matching greeting once a day | `specialDays.json` |
| `EmployerForm` | The optional employer form with live checks | Skills list in `content.json`; sends data to the back end |
| `useVisitTracker` (hook) | Creates the visitor key and records the visit | Browser storage; sends data to the back end |

### 5.3 Content files

| File | What it holds | Requirement |
|---|---|---|
| `src/content/content.json` | All CV text: profile, about, education, experience, skills, projects, certifications, interests, contact | FR-10, NFR-15 |
| `src/content/specialDays.json` | Every special day: name, type, date rule or yearly dates, message, photo, on/off switch | FR-15 to FR-22 |
| `public/photos/` | Profile, Beyond work and greeting photos and GIFs | FR-12 |
| `public/cv/Harinder-Kaur-CV.pdf` | My latest CV for download | FR-13, FR-14 |

Example entry in `specialDays.json`:

```json
{
  "id": "diwali",
  "name": "Diwali",
  "type": "yearly-table",
  "dates": { "2027": { "start": "2027-10-29", "end": "2027-10-29" } },
  "title": "Happy Diwali!",
  "message": "Wishing you and your family light, joy and prosperity.",
  "photo": "greetings/diwali.jpg",
  "enabled": true
}
```

---

## 6. Database Design

### 6.1 Entity diagram

```mermaid
erDiagram
    VISITORS {
        int id PK
        uuid visitor_key UK
        int visit_count
        timestamptz first_visit
        timestamptz last_visit
    }
    EMPLOYER_RESPONSES {
        int id PK
        varchar anonymous_id UK "only when no email and no company"
        text important_skills "Q1, up to 1000 characters"
        text_array aligned_skills "Q2 tick boxes"
        varchar aligned_other "Q2 Other, up to 150"
        text skills_to_develop "Q3, up to 1000 characters"
        boolean interested
        varchar email
        varchar role "up to 150"
        varchar company "up to 150"
        text duties "up to 2000 characters"
        varchar job_link "starts with https://"
        timestamptz created_at
    }
```

The two tables are independent: a visit and an employer response are never linked, so a response cannot be traced back to a visitor.

### 6.2 Table: visitors

| Column | Type | Rules |
|---|---|---|
| `id` | SERIAL | Primary key |
| `visitor_key` | UUID | Unique, not null |
| `visit_count` | INTEGER | Not null, default 1 |
| `first_visit` | TIMESTAMPTZ | Not null, default now |
| `last_visit` | TIMESTAMPTZ | Not null, default now |

### 6.3 Table: employer_responses

| Column | Type | Rules |
|---|---|---|
| `id` | SERIAL | Primary key |
| `anonymous_id` | VARCHAR(10) | Unique; format `EMP-` plus 6 letters or numbers; set only when email and company are both empty (FR-29) |
| `important_skills` | TEXT | Up to 1,000 characters |
| `aligned_skills` | TEXT[] | Values must come from my skills list |
| `aligned_other` | VARCHAR(150) | Optional |
| `skills_to_develop` | TEXT | Up to 1,000 characters |
| `interested` | BOOLEAN | Not null, default false |
| `email` | VARCHAR(254) | Optional; valid email format |
| `role` | VARCHAR(150) | Optional |
| `company` | VARCHAR(150) | Optional |
| `duties` | TEXT | Up to 2,000 characters |
| `job_link` | VARCHAR(500) | Optional; must start with `https://` |
| `created_at` | TIMESTAMPTZ | Not null, default now |

Database rules:
- A response must have at least one filled field (FR-28).
- `anonymous_id` must be filled when `email` and `company` are both empty, and must be empty otherwise (FR-29).
- Responses older than 24 months are deleted by a scheduled clean-up query (section 5 of the SRS).

### 6.4 Database user permissions

| Database user | Used by | Permissions |
|---|---|---|
| `site_writer` | Back end API | INSERT and UPDATE on `visitors`; INSERT on `employer_responses`; no SELECT on responses |
| `owner_reader` | My private data view | SELECT on both tables; DELETE on `employer_responses` for deletion requests |

Separating the two users means that, even if the public back end were misused, it could not read the stored data (NFR-02).

---

## 7. Back-End API Design

### 7.1 Endpoints

| Method | Path | Purpose | Success response |
|---|---|---|---|
| POST | `/api/visits` | Record a visit | `204 No Content` |
| POST | `/api/responses` | Save an employer response | `201 Created` with `{ "ok": true, "anonymousId": "EMP-7F3K9Q" }` (anonymous ID only if one was given) |
| GET | `/api/health` | Confirm the back end is running | `200 OK` with `{ "status": "ok" }` |

There is no endpoint that returns stored visits or responses.

### 7.2 Example request

```json
POST /api/responses
{
  "importantSkills": "Testing and clear communication",
  "alignedSkills": ["User Acceptance Testing", "Requirements and SRS writing"],
  "interested": true,
  "email": "recruiter@example.com",
  "role": "Junior QA Analyst",
  "company": "",
  "duties": "",
  "jobLink": "https://www.seek.com.au/job/..."
}
```

### 7.3 Checks on every request

| Check | Rule | Error response |
|---|---|---|
| Allowed origin | Requests only from my website's address | `403 Forbidden` |
| Rate limit | At most 5 form submissions and 60 visit records per visitor each hour | `429 Too Many Requests` |
| Not empty | At least one field has a value | `400 Bad Request` |
| Lengths | Each field within the limits in section 6.3 | `400 Bad Request` |
| Email | Valid format, if given | `400 Bad Request` |
| Job link | Starts with `https://`, if given | `400 Bad Request` |
| Skills | Tick-box values must match my skills list | `400 Bad Request` |
| Safe SQL | Every query uses parameters, never joined text (NFR-08) | — |

---

## 8. Key Flows

### 8.1 Page load and visit tracking

```mermaid
sequenceDiagram
    participant V as Visitor's browser
    participant FE as Front end
    participant BE as Back end
    participant DB as Database
    V->>FE: Opens the website
    FE->>FE: Loads CV content from content.json
    FE->>FE: Reads or creates visitor key in browser storage
    FE->>BE: POST /api/visits (visitor key)
    BE->>DB: Insert new visitor or add 1 to visit count
    BE-->>FE: 204 No Content
    Note over FE,BE: If the back end does not answer,<br/>the website keeps working with no error (FR-27)
```

### 8.2 Special-day pop-up

```mermaid
flowchart TB
    A[Page opens] --> B{"Is today a listed day<br/>that is switched on<br/>and not yet shown<br/>on this browser today?"}
    B -- No --> Z[No pop-up]
    B -- Yes --> E["Show greeting pop-up<br/>with photo and message,<br/>and remember 'shown today'"]
    E --> H["Visitor closes it with the button,<br/>the Esc key or a click outside"]
```

Pop-up designs (from my mockups):

| Day | Title | Message | Extra |
|---|---|---|---|
| My birthday (9 March) | Hi! It's my birthday today! | Thanks for stopping by on my special day. Would you like to send me a wish? | "Wish Harinder a happy birthday" button shows a thank-you note (front end only, nothing is saved) |
| My wedding anniversary | Hey! Today is my wedding anniversary! | Thank you for visiting on such a happy day. | — |
| Diwali | Happy Diwali! | Wishing you and your family light, joy and prosperity. | Gold festival colours |

### 8.3 Employer form

```mermaid
flowchart LR
    A["Employer opens /hiring<br/>and fills in any fields"] --> C{"At least one field filled,<br/>and email and job link<br/>valid if given?"}
    C -- No --> E["Send stays inactive or a<br/>friendly message shows<br/>next to the field"]
    E --> A
    C -- Yes --> H["Send to back end<br/>(note asks for an email if<br/>interest is ticked without one)"]
    H --> I{Saved?}
    I -- Yes --> J["Thank-you message, plus<br/>anonymous ID if one was given"]
    I -- No --> K["Please try again later"]
```

---

## 9. Private Data View Design

| Item | Design |
|---|---|
| Where it runs | Only on my laptop, at `http://127.0.0.1` (FR-39) |
| Access | Asks for my password before showing anything (FR-40) |
| Database connection | Uses the `owner_reader` user, stored only on my laptop |
| Screen 1: Visits | Total unique visitors, total visits, and visits from the last 30 days (FR-42) |
| Screen 2: Employer responses | Newest first, showing email or company name (or anonymous ID), date, interest flag, hiring details and answers (FR-41) |
| Filter | "Interested only" (FR-43) |
| Delete | Remove a response when someone asks me to (NFR-05) |

---

## 10. Security and Privacy Design

| Requirement | How the design meets it |
|---|---|
| NFR-01, NFR-02 | No public read endpoints; the back end's database user has no SELECT permission on responses |
| NFR-03 | Only the fields in section 6 are stored; no names, IP addresses or phone numbers |
| NFR-04 | Secrets in environment settings; a `.gitignore` file excludes `.env` files and data |
| NFR-05 | Deletion through my private view within 30 days of a request |
| NFR-06 | Vercel and Render serve the site over HTTPS |
| NFR-07 | Allowed-origin check and rate limits on the back end |
| NFR-08 | Parameterised SQL queries only |

---

## 11. Requirements Traceability

| Requirement | Design element |
|---|---|
| FR-01, FR-44 | Section order (3.2), sticky `Header` (5.2) |
| FR-02, FR-03 | `Hero`, `About` and `BeyondWork` components |
| FR-04 to FR-10 | CV section components reading `content.json` |
| FR-11 to FR-14 | Images and CV file locations (4.5, 5.3) |
| FR-15 to FR-22 | `GreetingPopup` and `specialDays.json` (5.3, 8.2) |
| FR-23 to FR-27 | `useVisitTracker`, `visitors` table, `/api/visits` (6.2, 7.1, 8.1) |
| FR-28 to FR-38 | `EmployerForm`, `employer_responses` table, `/api/responses` (6.3, 7, 8.3) |
| FR-39 to FR-43 | Private data view (9) |
| FR-45 | Visual design and animation (4) |
| FR-46 | `NotFoundPage` route (3.1) |
| NFR-01 to NFR-08 | Security and privacy design (10) |
| NFR-09 to NFR-13 | Image sizes, contrast, reduced motion, responsive rules (3.4, 4) |

---

## 12. Design Decisions

| No. | Decision | Reason |
|---|---|---|
| D-01 | My interests have their own "Beyond work" section, after Certifications, instead of sitting inside About | Keeps the About summary short and professional, and gives the photos room |
| D-02 | The birthday pop-up includes a "send a wish" button that only shows a thank-you note | Adds a friendly touch without storing any extra data |
| D-03 | The "Are you hiring?" button is in the hero, not in the sticky header | Keeps the header simple and focused on navigation |
| D-04 | Special-day dates are stored in a content file, not in the database | The dates are public and change once a year, so a file is simpler and needs no back-end call |
| D-05 | Two separate database users (writer and reader) | Makes it impossible for the public back end to read stored data |

### Open item

| No. | Item | Affects |
|---|---|---|
| 1 | National days (Independence Day and Republic Day): India, Australia or both | `specialDays.json` |

---

## 13. Revision History

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 12 December 2026 | Harinder Kaur | First version of the System Design Document |

---

Next step: I will start Stage 4, Implementation, by setting up the React project and building the Home page sections from this design.
