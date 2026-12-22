# Local Governance Suggestion Box

A responsive, frontend-only civic feedback app. Citizens can submit and browse
local suggestions; a clearly labeled demo admin panel can update their status
or delete them. The app uses browser storage and has no backend or external API.

## Requirements

- Node.js and npm

## Setup

From the project directory:

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To verify a production
build and preview it locally:

```bash
npm run build
npm run preview
```

Run the configured linter with:

```bash
npm run lint
```

## Deploying to GitHub Pages

The GitHub Actions workflow builds and deploys the site whenever changes are
pushed to `main`. For the first deployment, open the repository's **Settings →
Pages** and select **GitHub Actions** as the build and deployment source if it
is not already selected.

The configured project URL is:

```text
https://majidkhan-1.github.io/local_governance/
```

The Vite build uses the repository subpath on GitHub Actions. The Pages
`404.html` fallback preserves React Router deep links when a route is refreshed.

## Features

- Submit suggestions with required-field validation and optional citizen name.
- Browse suggestions and search by title or description.
- Filter by category and status; open a suggestion for its complete details.
- Review total, pending, under-review, in-progress, and resolved counts in the
  admin dashboard.
- Change a suggestion's status or delete it after confirmation.
- Sign in to the demo admin panel with the sample credentials shown on its login
  page.
- Persist suggestions in Local Storage and initialize demo suggestions when
  the storage key is absent.
- Responsive navigation, cards, and admin controls for mobile through desktop.

The admin panel is a learning/demo interface, **not a protected admin system**.
The demo login is client-side only: credentials are included in the public
frontend and an informed user can bypass the route check. It does not provide
real identity verification or access control. Use a backend or a trusted
authentication provider for production.
The dashboard's **Pending** count represents suggestions whose status is
`Submitted`.

### Demo login credentials

- Email: `demo-admin@example.com`
- Username: `demo-admin`
- Password: `governance-demo`

Sign in with either the demo email or username. These are public demo values,
not secrets.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home page and recent suggestions |
| `/submit` | Submit a suggestion |
| `/suggestions` | Search and filter community suggestions |
| `/suggestions/:id` | View a suggestion's details |
| `/admin/login` | Demo admin sign-in |
| `/admin` | Demo admin dashboard |

## Project structure

```text
src/
├── assets/
├── components/
│   ├── admin/       # Admin sidebar, statistics, and suggestion controls
│   ├── common/      # Shared navigation, status, empty, and confirmation UI
│   └── suggestions/ # Suggestion form, filters, cards, and list
├── context/         # Shared suggestion state and provider
├── hooks/           # Context access hook
├── pages/           # Route-level page components
├── routes/          # React Router definitions
├── services/        # Suggestion operations and Local Storage access
├── utils/           # Categories, statuses, model validation, and helpers
├── App.jsx          # Shared application shell
├── main.jsx         # React entry point and provider setup
└── index.css        # Tailwind import and global styles
```

## Local Storage and limitations

Suggestions are stored under the `local-governance-suggestions` key. Each
record includes an ID, title, category, description, area, optional citizen
name, status, and creation/update timestamps. Components use the suggestion
context; Local Storage reads and writes are kept in the service layer.
Statuses are `Submitted`, `Under Review`, `In Progress`, `Resolved`, and
`Rejected`.

Local Storage is specific to the browser profile and site origin. Data is not
shared with other users or devices, and can be removed by clearing browser
storage. It is not a secure database: users can inspect or edit it, browser
storage may be unavailable or full, and there is no backup or multi-user
synchronization. Storage errors are surfaced in the app. Invalid saved data is
left untouched rather than being silently replaced with demo records.

The demo admin session uses `sessionStorage` and ends when the browser tab
session ends or the user signs out. This is only a convenience for the demo;
session storage is editable by the user and is not security.
