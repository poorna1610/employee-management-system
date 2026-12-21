# Staffroom – Employee Management System

A small, responsive web app to add, search, filter, sort, edit and delete employees. Built with **only HTML5, CSS3 and vanilla JavaScript** (no frameworks, no libraries). Data is saved in your browser's `localStorage`.

## Live links

| Item | Link |
|------|------|
| Live site | _add your GitHub Pages / Netlify URL here_ |
| Repository | _add your repo URL here_ |

## Team

| Name | Role | GitHub |
|------|------|--------|
| _Your name_ | Developer | _@username_ |
| _Teammate_ | Designer | _@username_ |

## Features

- Summary cards: total, active, on leave, average salary
- Headcount by department (pure CSS bars)
- Live search by name, role or email
- Filter by department and status; sort by name, salary or newest joiner
- Add / edit employees in an accessible dialog with inline validation
- Delete with confirmation; toast messages for every action
- Mobile-first: rows become stacked cards at 375px, full table at 1440px
- Light and dark mode, keyboard focus styles, reduced-motion support

## Screenshots

Add images to `assets/images/` and link them here:

| 375px (mobile) | 1440px (desktop) |
|----------------|------------------|
| `![Mobile](assets/images/mobile.png)` | `![Desktop](assets/images/desktop.png)` |

## Folder structure

```
employee-management-system/
├── index.html
├── css/style.css
├── js/app.js
├── assets/images/
└── README.md
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in any modern browser. No build step or install needed.
3. To reset the demo data, clear this site's data in your browser (or run `localStorage.clear()` in the console).
