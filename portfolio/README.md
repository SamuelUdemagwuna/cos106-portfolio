# COS 106 Term Project — Student Portfolio & Academic Management Site

A five-page, responsive website built with plain HTML, CSS, and JavaScript
(no frameworks, no build step). It doubles as a personal portfolio and a
small academic management tool, per the COS 106 project brief.


## Pages

| Page            | File            | What it covers |
|-----------------|-----------------|-----------------|
| Homepage        | `index.html`    | Name, photo, welcome message, nav, bio |
| About Me        | `about.html`    | Education, aspirations, skills, hobbies, intro video |
| Projects        | `projects.html` | 3 projects with images, descriptions, links, category filter |
| Academic Planner| `planner.html`  | Add / complete / delete tasks (JavaScript) |
| Contact         | `contact.html`  | Form with name, email, phone, message + JS validation |

## Project structure

```
portfolio/
├── index.html
├── about.html
├── projects.html
├── planner.html
├── contact.html
├── css/
│   └── style.css        # single external stylesheet for the whole site
├── js/
│   ├── main.js           # nav toggle, scroll reveals, hero terminal, skill bars
│   ├── planner.js        # task manager (add / complete / delete)
│   ├── contact.js        # contact form validation
│   └── projects.js       # project category filter
├── images/
│   ├── avatar.svg
│   ├── favicon.svg
│   ├── project-planner.svg
│   ├── project-weather.svg
│   └── project-portfolio.svg
└── README.md
```

## How each requirement is met

**HTML** — semantic elements (`header`, `nav`, `main`, `section`, `article`,
`footer`) throughout; forms on the Planner and Contact pages; a table on the
About page (education history) and Planner page (task list); images (`<img>`
avatar, project screenshots) on every relevant page; hyperlinks in nav,
projects, and footer; lists (skills, hobbies, contact info); an embedded
`<video>` element on the About page for the multimedia requirement.

**CSS** — one external stylesheet (`css/style.css`); responsive layout with
media queries down to mobile; Flexbox (header, footer, form rows) and CSS
Grid (project cards, highlight cards, planner layout); a styled, sticky nav
with a mobile hamburger menu; transitions/animations (hover states, skill-bar
fill, task row insert/remove, hero typing effect); one consistent color
system defined as CSS variables in `:root`.

**JavaScript** — event handling (clicks, form submits, blur/input, scroll);
DOM manipulation (rendering the task table, building the terminal lines,
toggling the mobile nav); form validation (empty-field checks, an email
regex, a digits-only phone regex); dynamic content updates (task stats,
success banner, footer year); arrays and functions (`tasks` array with
`addTask` / `toggleComplete` / `deleteTask`); and the Academic Planner itself
as the interactive task management system.


## Running it locally

No installation needed — just open `index.html` in a browser. For the best
experience (so relative links behave exactly as they will once hosted), open
the folder with a local server instead, e.g. with VS Code's "Live Server"
extension, or from a terminal:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Hosting it (GitHub Pages)

The brief asks for a hosted link plus a link to the GitHub repository. GitHub
Pages is the fastest free option:

1. Create a new GitHub repository (e.g. `cos106-portfolio`).
2. Push this folder's contents to the repository:
   ```
   git init
   git add .
   git commit -m "COS 106 term project"
   git branch -M main
   git remote add origin https://github.com/<your-username>/cos106-portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch",
   branch `main`, folder `/ (root)`, then **Save**.
5. After a minute or two, your site will be live at:
   `https://<your-username>.github.io/cos106-portfolio/`
6. Submit both that link and the repository link
   (`https://github.com/<your-username>/cos106-portfolio`).

## Browser support note

The site uses standard, widely-supported HTML/CSS/JS (Flexbox, Grid, the
`IntersectionObserver` API, `<video>`). It has graceful fallbacks for older
browsers (e.g. animations simply skip to their end state if
`IntersectionObserver` isn't available).
