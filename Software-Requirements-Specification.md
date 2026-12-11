# Software Requirements Specification (SRS)
## Harinder_Kaur's_Website

| Item | Detail |
|---|---|
| Project | Harinder_Kaur's_Website |
| Document | Software Requirements Specification |
| Prepared by | Harinder Kaur |
| Version | 1.0 |
| Date | 11 December 2026 |
| SDLC stage | Stage 2: Requirements Analysis |
| Related document | Project Planning Document (Stage 1) |

---

## 1. Introduction

### 1.1 Purpose

This document defines what my personal professional website must do and how I will build it. I use it as the single reference for design, development and testing. Every requirement has an ID so that I can trace it to a design decision and a test case.

The document has two parts:

| Part | What it answers |
|---|---|
| **Part A: Requirements** | What the website must do, what it must show, and how well it must work |
| **Part B: Technical Specification** | Which languages, technologies and structure I will use to build it |

### 1.2 Product overview

Harinder_Kaur's_Website is my online CV. It presents my education, experience, skills, projects and certifications to employers and recruiters with a professional, modern and techy design. It also gives employers an optional way to share feedback and hiring interest, greets visitors on festivals and special days, and records visits privately. All collected data is visible only to me.

### 1.3 Scope

| In scope | Out of scope |
|---|---|
| CV sections: Home, About, Education, Experience, Skills, Projects, Certifications, Contact | Referee or reference details |
| Festival and special-day greeting pop-ups with my own photos | My home address and phone number |
| Private visitor tracking | My age or year of birth |
| Optional employer feedback and hiring-interest form | Showing any collected data on the public website |
| A private data view that only I can use | Visitor accounts or logins |
| Download CV button | Payments, blog or chat |
| Animations, photos and GIFs, responsive layout | |

### 1.4 Definitions

| Term | Meaning in this document |
|---|---|
| Visitor | Anyone who opens the website |
| Employer | A visitor who uses the employer form, such as a recruiter or hiring manager |
| Anonymous ID | A random code, for example EMP-7F3K9Q, given to an employer response only when it has neither an email address nor a company name, so I can still identify and review it |
| Visitor key | A random code stored in a visitor's browser so repeat visits can be counted without identifying the person |
| Private data view | A page that runs only on my laptop and shows stored data |
| Must / Should / Could | Priority: Must = required for release; Should = expected; Could = if time allows |

---

## 2. Overall Description

### 2.1 Product perspective

The website is a new, self-contained product. It has a public front end, a small back end that only saves data, a database, and a private view for me.

```mermaid
flowchart LR
    V[Visitor or employer<br/>web browser] --> W[My website<br/>React front end]
    W -- form data and visits --> B[Back end<br/>checks and saves only]
    B -- save --> D[(PostgreSQL<br/>database)]
    P[My private data view<br/>my laptop only] -- read --> D
```

### 2.2 Users

| User | Needs | Access to stored data |
|---|---|---|
| Me (owner, developer and tester) | Present my profile; review employer feedback and visits | Full, through my private view only |
| Employers and recruiters | See my profile quickly; optionally share feedback or interest | None; they only see a confirmation (and their anonymous ID, if one is given) after sending |
| General visitors, friends and family | Learn about me; see greetings on special days | None |

### 2.3 Operating environment

| Item | Environment |
|---|---|
| Visitors' devices | Desktop, laptop, tablet and phone |
| Browsers | Latest two versions of Chrome, Edge, Safari and Firefox |
| My development machine | Windows laptop with Visual Studio Code and Docker |

### 2.4 Assumptions

| ID | Assumption |
|---|---|
| A-01 | Visitors use a modern browser with JavaScript turned on. |
| A-02 | Visitor counts are approximate: clearing the browser or changing device counts as a new visitor. |
| A-03 | Dates of lunar festivals change every year, so I update them each December from published calendars. Some regional dates differ by one day. |
| A-04 | Free plans of the hosting services I use remain available. |
| A-05 | I provide the CV file, photos and GIFs, and update them when needed. |

### 2.5 Constraints

| ID | Constraint |
|---|---|
| C-01 | I build the front end with React and use PostgreSQL as the database. |
| C-02 | The public website never connects to the database directly. |
| C-03 | I use free tools and services only; the domain name is the only paid item. |
| C-04 | I am the only developer, and the first version must be live before 17 December 2026. |
| C-05 | I follow the Australian Privacy Principles by collecting only the data I need and stating how I use it. |

---

# Part A: Requirements

## 3. Functional Requirements

### 3.1 Profile sections

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The website shows these sections in order: Home, About, Education, Experience, Skills, Projects, Certifications, Contact. | Must |
| FR-02 | The Home section shows my name, my professional title "Web Developer \| Tester \| Teacher \| Business Analyst \| QA", my photo and a short tagline. | Must |
| FR-03 | The About section shows a short professional summary and my languages, and presents my interests in a unique, interactive way with my own photos (for example, cards that reveal a photo and a short line when hovered over or tapped). The exact style is decided in the Design stage. | Must |
| FR-04 | Each Education entry shows the qualification, institution, location and dates, newest first. | Must |
| FR-05 | Each Experience entry shows the job title, organisation, location, dates and main duties, newest first. | Must |
| FR-06 | Skills are shown in groups (for example, Programming, Testing, Tools, Professional). | Must |
| FR-07 | Each project shows its name, date, short description, my role and the technologies used. | Must |
| FR-08 | Certifications show the name, provider, date, and "In progress" where it applies. | Must |
| FR-09 | Contact shows my email, LinkedIn and GitHub links only. | Must |
| FR-10 | All CV text is stored in one content file, so I can update content without changing the layout. | Must |

**Content to be shown**

| Section | Entries |
|---|---|
| Education | Professional Year, Performance Education, Brisbane · Nov 2025 – Present (expected completion Jan 2027) |
| | Graduate Diploma of Early Childhood Education, Southern Cross University · Feb 2025 – Jan 2026 |
| | Master of Information Technology (Software Development), Southern Cross University, Gold Coast · Nov 2022 – Oct 2024 |
| | Bachelor of Technology (Computer Science), Haryana Engineering College (Kurukshetra University), Haryana, India · Aug 2015 – May 2019 |
| | Class 12, S.D. Public School, Jagadhri, India · 2015 |
| | Class 10, Anand Public School, Yamuna Nagar, India · 2013 |
| Experience | UAT and Web Development Intern, Polymorphic Solutions Pty Ltd, Brisbane · Nov 2026 – Present |
| | Early Childhood Teacher, Guardian Childcare & Education, Ipswich · Nov 2025 – Nov 2026 |
| | Lead Educator, Bright Future, Park Ridge · Apr 2025 – Oct 2025 |
| | Student Counsellor, Yale Migration, Brisbane · Oct 2024 – May 2025 |
| | Gatehouse Security and Office Administration, Primary Connect + Metcash · Apr 2024 – Oct 2024 |
| | Customer service and security roles, including Noodle Box and Café 63 · 2022 – 2024 |
| | Founder and Teacher, Visa Buddy, India · Aug 2020 – Jan 2022 |
| | Junior Web Developer, Daffodils Software Solutions Pvt. Ltd., Hisar, India · Jun 2019 – Oct 2019 |
| Projects (featured) | Harinder_Kaur's_Website (this project) |
| | University Library App and API · Sep 2024 · Java, MySQL, GitHub, Jira, Confluence · team lead |
| | Food & Beverage Management System · Nov 2022 · Jira, Confluence, Agile |
| | AR University Interface · Unity |
| Projects (early) | Bar Code Scanner (Java, MySQL); Hotel Management System, Event Management System, Notice Board and College Networking Site (PHP, HTML, CSS, JavaScript, MySQL) |
| Certifications | ISTQB certification (in progress) |
| | Java Software Development, Netmax Software Solution, Chandigarh · June 2017 |
| | PHP Web Development, Netmax Software Solution, Chandigarh · June 2018 |
| Languages | English, Hindi, Punjabi |
| Interests | Art, reading, cooking, celebrating festivals, making friends, maths, history, politics, facts and new research, keeping up with world news, caring for the planet |

**Skills to be shown**

| Group | Skills |
|---|---|
| Programming and web | Java, JavaScript, PHP, C, C++, HTML, CSS, jQuery |
| AI | AI-assisted development, prompt engineering, preparing knowledge base content for AI search |
| Databases | MySQL, PostgreSQL |
| Testing and quality | User Acceptance Testing (UAT), regression testing, confirmation testing, bug reporting |
| Tools and platforms | GitHub, Jira, Confluence, Docker, Microsoft Azure, Cisco Packet Tracer, Unity, Microsoft Office (Word, Excel, PowerPoint, Outlook) |
| Business analysis and planning | Requirements gathering, writing requirement and specification documents (SRS), translating business needs into IT requirements, project planning, Agile, SDLC |
| Support and administration | Ticketing and help desk support, administration, knowledge base writing, documentation management |
| Professional | Stakeholder communication, team leadership, meeting facilitation and minutes, presentation skills, problem solving, quick learner, confident, positive attitude that brings good energy and a smile to the workplace |

### 3.2 Photos, GIFs and Download CV

| ID | Requirement | Priority |
|---|---|---|
| FR-11 | The website shows my photos and GIFs in the Home section and in greeting pop-ups. | Must |
| FR-12 | I can add or replace photos and GIFs by placing files in one folder and listing them in the content file. | Must |
| FR-13 | A Download CV button downloads my latest CV as a PDF. | Must |
| FR-14 | I can replace the CV file in one place without changing any code. | Must |

### 3.3 Festival and special-day greetings

| ID | Requirement | Priority |
|---|---|---|
| FR-15 | When a visitor opens the website on a listed day, a pop-up shows a greeting with my own photo or a short animation. | Must |
| FR-16 | Fixed-date days use a yearly rule (for example, Christmas on 25 December). | Must |
| FR-17 | Days that move every year (lunar or weekday-based) use a yearly date table with a start and end date. | Must |
| FR-18 | Eid greetings use a two-day window, because the exact date depends on moon sighting. | Must |
| FR-19 | The pop-up shows at most once per day per visitor and closes with a button, the Esc key, or a click outside it. | Must |
| FR-20 | If no date is stored for the current year, no pop-up appears and no error is shown. | Must |
| FR-21 | Personal days are switched on or off individually, so I control which ones visitors see. Only my birthday and my wedding anniversary are switched on. | Must |
| FR-22 | Each greeting has its own message and photo, which I can change in one place. | Should |

**Days covered**

| Type | Days |
|---|---|
| Fixed date | New Year (1 Jan), Valentine's Day (14 Feb), International Women's Day (8 Mar), Siblings Day (10 Apr), Christmas (25 Dec) |
| National days | Independence Day and Republic Day [India, Australia or both: to confirm] |
| Changes every year | Lohri, Holi, Baisakhi, Raksha Bandhan, Janmashtami, Ganesh Chaturthi, Navratri, Dussehra, Valmiki Jayanti, Karwa Chauth, Ahoi Ashtami, Diwali, Bhai Dooj, Vishwakarma Day, Pongal, Onam, Eid al-Fitr, Eid al-Adha and the Gurpurab (Prakash Purab) of all ten Sikh Gurus, including Guru Nanak Dev Ji and Guru Gobind Singh Ji |
| Weekday-based (Australian and Indian dates) | Mother's Day (second Sunday of May in both countries); Father's Day (first Sunday of September in Australia, third Sunday of June in India); Grandparents Day (last Sunday of October in Australia; India has no fixed national date); Friendship Day (first Sunday of August in India, International Friendship Day on 30 July) |
| Teachers' Day | Indian Teachers' Day (5 September) and Australian World Teachers' Day (last Friday of October) |
| Discovery, science and planet days | National Science Day (28 February), Pi Day (14 March), Earth Day (22 April), World Environment Day (5 June), Moon Landing Day (20 July), Engineers' Day (15 September), National Mathematics Day (22 December), with a greeting that celebrates the discovery of zero |
| Personal days | My birthday and my wedding anniversary, each with a personal photo and a playful message, for example "Hey! Today is my wedding anniversary!" |

### 3.4 Visitor tracking

| ID | Requirement | Priority |
|---|---|---|
| FR-23 | On a first visit, the website creates a random visitor key and stores it in the visitor's browser. | Must |
| FR-24 | On each visit, the back end saves a new visitor or adds one to that visitor's visit count. | Must |
| FR-25 | The system stores only the visitor key, visit count, and first and last visit times. It does not store names, IP addresses or exact locations. | Must |
| FR-26 | Visitor numbers are never shown on the public website. | Must |
| FR-27 | If the back end is unavailable, the website still loads and works with no error shown. | Must |

### 3.5 Employer form

The employer form has its own page and is reached from an "Are you hiring?" button. **Every field is optional.**

| Group | Field | Type |
|---|---|---|
| Feedback | Q1. Which skills do you think are important these days? | Free text, up to 1,000 characters |
| Feedback | Q2. Which of these skills align with my existing skills? | Tick boxes built from my skills list, plus an "Other" box |
| Feedback | Q3. Which skills should I keep developing, or which useful skills could I learn next? | Free text, up to 1,000 characters |
| Interest | "I am interested in your profile. Please contact me." | Tick box |
| Contact | Email address | Email |
| Hiring details | Role being hired for | Text, up to 150 characters |
| Hiring details | Company name | Text, up to 150 characters |
| Hiring details | Duties | Free text, up to 2,000 characters |
| Hiring details | Link to the job description (for example LinkedIn or Seek) | Web link starting with https:// |

| ID | Requirement | Priority |
|---|---|---|
| FR-28 | No field is required. The Send button becomes active once at least one field has a value. | Must |
| FR-29 | A response that includes an email address or a company name is identified by them. A response with neither receives a unique anonymous ID. | Must |
| FR-30 | After sending, the employer sees a thank-you message, which includes their anonymous ID if one was given. | Should |
| FR-31 | An employer can tick the interest box, enter only an email, and send. | Must |
| FR-32 | If the interest box is ticked without an email, a friendly note asks for an email but still allows sending. | Should |
| FR-33 | An email, if entered, must be in a valid format before the form can be sent. | Must |
| FR-34 | A job link, if entered, must start with https:// before the form can be sent. | Must |
| FR-35 | The Q2 tick boxes come from the same skills list as the Skills section. | Should |
| FR-36 | The back end checks every field again for format and length, and rejects anything invalid. | Must |
| FR-37 | The form never asks for a name, phone number or other identity details. | Must |
| FR-38 | The form shows a short privacy note: what is stored, that only I can see it, and how to ask me to delete it. | Must |

### 3.6 Private data view

| ID | Requirement | Priority |
|---|---|---|
| FR-39 | The private view runs only on my laptop and cannot be opened from any other device. | Must |
| FR-40 | It asks for my password before showing any data. | Must |
| FR-41 | It lists employer responses, newest first, with email or company name (or anonymous ID), date, interest flag, hiring details and answers. | Must |
| FR-42 | It shows the total number of unique visitors, total visits and recent visits. | Must |
| FR-43 | It can filter employer responses to show only those marked "interested". | Should |

### 3.7 Navigation and layout

| ID | Requirement | Priority |
|---|---|---|
| FR-44 | A navigation bar links to every section and to the employer form; on phones it becomes a menu button. | Must |
| FR-45 | The design is dark, professional and techy, with animations: a typing effect on the Home section, sections that appear on scroll, hover effects and smooth page transitions. | Must |
| FR-46 | An unknown web address shows a friendly "page not found" page with a link to Home. | Should |

---

## 4. Non-Functional Requirements

| ID | Category | Requirement | How I will check it |
|---|---|---|---|
| NFR-01 | Privacy | No visitor or employer data appears anywhere on the public website. | Review every page; try to open stored data from the public site |
| NFR-02 | Privacy | The public back end can only save data; it has no way to return stored data. | Test that read requests are refused |
| NFR-03 | Privacy | Only the minimum data is stored; email only if the employer chooses to give it. | Review the stored fields |
| NFR-04 | Privacy | Data, passwords and settings files are never uploaded with the code. | Check before every upload |
| NFR-05 | Privacy | I delete an employer's response within 30 days if they ask, quoting their email, company name or anonymous ID. | Process check |
| NFR-06 | Security | The live website uses HTTPS. | Browser check |
| NFR-07 | Security | The back end accepts requests only from my website and limits repeated requests to stop spam. | Test with repeated requests |
| NFR-08 | Security | All database commands use safe parameters, never text typed by visitors. | Test with harmful input |
| NFR-09 | Performance | The home page scores 90 or more for performance in Lighthouse (desktop). | Lighthouse report |
| NFR-10 | Performance | Each GIF is 2 MB or smaller. | File check |
| NFR-11 | Accessibility | Text contrast meets WCAG 2.2 AA; images have descriptions; everything works with a keyboard. | Lighthouse score of 95 or more; keyboard test |
| NFR-12 | Accessibility | Large animations are reduced when the visitor's device has "reduce motion" turned on. | Device setting test |
| NFR-13 | Responsiveness | The layout works from 360 px phones to 1920 px desktops with no sideways scrolling. | Test on phone and desktop sizes |
| NFR-14 | Compatibility | The website works on the browsers listed in section 2.3. | Cross-browser test |
| NFR-15 | Maintainability | CV content, photos, the CV file and special-day dates can each be updated in one place. | Update test |
| NFR-16 | Availability | If the back end is down, the CV still loads; only the employer form shows "Please try again later". | Test with the back end stopped |

---

## 5. Data Requirements

| Data | What is stored | What is never stored |
|---|---|---|
| Visitors | Visitor key, visit count, first visit time, last visit time | Names, IP addresses, exact location |
| Employer responses | Anonymous ID (only when no email or company name is given), answers to Q1 to Q3, interest flag, email (if given), role, company, duties, job link (if given), date sent | Names, phone numbers |
| Special-day dates | Day name, year, start date, end date, message, photo | Nothing personal unless I switch it on |

Employer responses are kept for 24 months and then deleted. The detailed table design is part of the Design stage.

---

# Part B: Technical Specification

## 6. Languages and Technologies

### 6.1 Programming and markup languages

| Language | Where I use it |
|---|---|
| JavaScript (with JSX) | React components for the front end, and the back end in Node.js |
| HTML5 | Page structure (written through JSX in React) |
| CSS3 | Styling, layout, responsive design and animations |
| SQL | Creating database tables, and saving and reading data in PostgreSQL |
| JSON | Exchanging data between the front end and the back end |
| Markdown | Project documents |

### 6.2 Frameworks, libraries and tools

| Area | Technology | Purpose |
|---|---|---|
| Front end | React with Vite | Build the website from reusable components |
| Navigation | React Router | Move between the main page, employer form and "page not found" |
| Animation | Framer Motion | Scroll reveals, page transitions, pop-up animations |
| Back end | Node.js with Express | Receive, check and save form data and visits |
| Database | PostgreSQL | Store visitor and employer data |
| Local database | Docker | Run PostgreSQL on my laptop during development |
| Code editor | Visual Studio Code | Write, run and debug code |
| Version control | Git | Track every change |
| Automated testing | Vitest and the Node.js test runner | Unit and back-end tests |
| Manual and API testing | Postman | Check the back end responses |
| Quality checks | Lighthouse (Chrome) | Performance and accessibility scores |
| Hosting | Vercel (website), Render (back end), Neon (online PostgreSQL) | Publish the website on free plans |
| Domain | harinderkaur.dev (planned) | My own web address |

### 6.3 Knowledge and skills I apply

| Area | Knowledge |
|---|---|
| React | Components, props, state, effects, forms and routing |
| Web fundamentals | HTTP requests and responses, JSON, HTTPS, browser storage |
| Back end | Building save-only API routes, checking input, handling errors |
| Database | Table design, primary and foreign keys, safe SQL parameters |
| Security and privacy | Keeping secrets out of code, limiting data collection, allowed origins |
| Styling | Responsive layouts with Flexbox and Grid, CSS variables, accessible animation |
| Testing | Unit, integration, system, regression, confirmation and user acceptance testing |
| Project practice | SDLC, Agile increments, requirements traceability, version control |

## 7. System Specification

### 7.1 Components

| Component | Runs on | Responsibility | Reads stored data? |
|---|---|---|---|
| Front end (React) | Vercel | Shows the CV, animations, greetings and the employer form | No |
| Back end (Express) | Render | Checks and saves visits and employer responses | No |
| Database (PostgreSQL) | Neon (live), Docker (development) | Stores the data | Holds it |
| Private data view | My laptop only | Shows stored data to me | Yes, only me |

### 7.2 Back-end functions

| Function | Input | Result |
|---|---|---|
| Record a visit | Visitor key | Adds a visitor or increases the visit count |
| Save employer response | Any of the employer form fields | Saves the response and returns only a confirmation, plus the anonymous ID if one was given |
| Health check | None | Confirms the back end is running |

There is deliberately no public function that returns stored data.

### 7.3 Visit and form flow

```mermaid
sequenceDiagram
    participant V as Visitor's browser
    participant W as Website
    participant B as Back end
    participant D as Database
    V->>W: Opens the website
    W->>B: Sends visitor key
    B->>D: Save or update visit
    V->>W: Fills in employer form and clicks Send
    W->>B: Sends form data
    B->>B: Checks every field
    B->>D: Saves response (anonymous ID if no email or company)
    B-->>W: Returns confirmation only
    W-->>V: Shows thank-you message
```

---

## 8. Acceptance Criteria (Release 1.0)

Release 1.0 is accepted when all of the following are true:

| No. | Criterion |
|---|---|
| AC-01 | Every "Must" requirement passes its test cases. |
| AC-02 | Every privacy and security requirement (NFR-01 to NFR-08) passes. |
| AC-03 | There are no open critical or high defects. |
| AC-04 | Lighthouse scores: performance 90 or more (desktop), accessibility 95 or more. |
| AC-05 | The website works on Chrome, Edge, an Android phone and an iPhone. |
| AC-06 | Employer form: an empty form cannot be sent; a response with no email or company name saves with an anonymous ID; a response with an email or company name saves without one; an interest-only response saves; an invalid email or job link is rejected. |
| AC-07 | Greetings tested with test dates for at least Christmas, Diwali, Eid and one personal day. |
| AC-08 | No data, passwords or settings files are in the project history. |
| AC-09 | I have completed user acceptance testing and recorded the result. |

---

## 9. Testing Approach

I test each feature in the same increment in which I build it, and I finish the release with full regression testing and user acceptance testing.

| Test level | What I test |
|---|---|
| Unit testing | Special-day date lookup, form field checks, anonymous ID format |
| Integration testing | Website, back end and database working together |
| System testing | Complete visitor and employer journeys on desktop and phone |
| Regression testing | Earlier features after every change |
| Confirmation testing | Every fixed defect |
| User acceptance testing | The whole website against this document |

Each test case refers to a requirement ID from this document.

---

## 10. Items to Confirm

| No. | Item | Affects |
|---|---|---|
| 1 | Special days: national days for India, Australia or both | FR-15 to FR-22 |

---

## 11. Revision History

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 11 December 2026 | Harinder Kaur | First version of the SRS |
