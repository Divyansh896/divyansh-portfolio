# Divyansh Portfolio

A responsive React portfolio for presenting projects, skills, experience, and contact information.

## Technology

- React 19
- React Router
- Bootstrap 5
- Framer Motion
- EmailJS
- Lucide and React Icons

## Project structure

```text
src/
├── Components/
│   ├── ContactForm/       # Contact form UI and styles
│   ├── Footer/            # Shared site footer
│   ├── HomePage/          # Landing page sections
│   ├── Navbar/            # Responsive navigation
│   ├── PageTransition/    # Reusable page transition
│   ├── Projects/          # Project gallery and project details
│   └── TransitionOverlay/ # Full-screen transition overlay
├── services/
│   └── emailService.js    # EmailJS integration
├── App.js                 # Application shell and routes
├── App.css                # App-level styles
├── Global.css             # Shared design-system styles
└── index.js               # React entry point

public/                    # Static assets served at the root
build/                     # Generated production output
```

## Getting started

```bash
npm install
npm start
```

The development server runs at `http://localhost:3000`.

## Environment variables

Create a `.env` file locally and provide:

```dotenv
REACT_APP_EMAILJS_SERVICE_ID=...
REACT_APP_EMAILJS_TEMPLATE_ID=...
REACT_APP_EMAILJS_PUBLIC_KEY=...
```

Restart the development server after changing environment variables.

## Scripts

- `npm start` starts the development server.
- `npm test` runs the test suite in watch mode.
- `npm run build` creates an optimized production build.

## Conventions

- Keep route-level components in `src/Components`.
- Keep API and third-party integrations in `src/services`.
- Keep reusable constants and configuration near the feature that uses them.
- Write comments for intent or non-obvious behavior, not for every statement.
