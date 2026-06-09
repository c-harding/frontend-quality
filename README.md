# Frontend Quality Exercise

This repository is a hands-on frontend quality exercise for the TH Rosenheim course **SQS Software Qualitätssicherung**.

Students work on an intentionally flawed Angular starter app during an exercise called **"Fix the Frontend"**.

📄 [Slide handouts (PDF)](https://c-harding.github.io/frontend-quality-talk/main/notes-export.pdf)

The app implements a small **Task Manager (“My Tasks”)** use case and contains realistic issues in TypeScript, linting/formatting, accessibility, and design consistency.

The slides are available at https://github.com/c-harding/frontend-quality-talk.

## Learning goals

By the end of the exercise, students should be able to:

- identify and fix common TypeScript problems in Angular code
- enable and use linting and formatting tooling step by step
- spot and improve basic accessibility issues
- improve visual and architectural consistency in frontend code
- work with a small but realistic quality-improvement workflow

## Setup

Before you start, make sure you have the following installed:

- Node.js: https://nodejs.org/en/download

## Quick start

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm start
```

Then open `http://localhost:4200/` in the browser.

Run the starter build:

```bash
npm run build
```

Run the existing unit tests:

```bash
npm test
```

## What students receive

The starter state is intentionally imperfect, but still runnable.

Included feature scope:

- task list view with title, status, priority, and time estimate
- filter for `All`, `Open`, and `Done`
- add/edit task flow with unsaved-changes dialog
- delete confirmation dialog

Intentionally planted issue categories:

## Enable Quality Tooling

This starter intentionally keeps strict quality gates disabled. Use the steps below to enable them.

### 1) Enable TypeScript strict mode

Update `tsconfig.json`:

- set `compilerOptions.strict` to `true`
- set `angularCompilerOptions.strictInjectionParameters` to `true`
- set `angularCompilerOptions.strictInputAccessModifiers` to `true`
- set `angularCompilerOptions.strictTemplates` to `true`

Then verify:

```bash
npm run build
```

### 2) Enable ESLint

Install and scaffold ESLint for Angular:

```bash
npm install -D eslint @eslint/js @typescript-eslint/parser @typescript-eslint/eslint-plugin @angular-eslint/eslint-plugin @angular-eslint/eslint-plugin-template @angular-eslint/template-parser angular-eslint
npm run ng g angular-eslint:add-eslint-to-project
```

Add scripts in `package.json` under `scripts`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit"
  }
}
```

Then verify:

```bash
npm run lint
npm run typecheck
```

### 3) Enable Prettier enforcement

Prettier is already configured in `.prettierrc`. Add scripts in `package.json` under `scripts`:

```json
{
  "scripts": {
    "format": "prettier . --write",
    "format:check": "prettier . --check"
  }
}
```

Then verify:

```bash
npm run format:check
```

### 4) Add a single check command

Add this script in `package.json` under `scripts`:

```json
{
  "scripts": {
    "check": "npm run lint && npm run format:check && npm run typecheck && npm test"
  }
}
```

Then verify:

```bash
npm run check
```

## Additional Resources

Examples:

- unlabeled form field
- icon-only control without accessible text
- weak contrast text
- removed focus indication
- non-semantic clickable element

### 4. Design consistency

Examples:

- duplicated local button and dialog styles
- inconsistent spacing and colors
- action styles that do not align with shared behavior

## Troubleshooting

### `npm start` fails because port 4200 is already in use

Start Angular on a different port:

```bash
npm start -- --port 4201
```

### `npm install` fails because of dependency resolution issues

Delete `node_modules` and `package-lock.json`, then reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

### `npm test` fails in the starter state

That can happen if the starter UI was changed without updating tests yet. In the intended final exercise setup, test behavior should be verified before delivery.

### ESLint commands fail because config files do not exist yet

That is expected in the starter state. Follow the ESLint enablement steps above first.

### `npm run format:check` fails immediately

That is expected once students add the Prettier scripts. The starter contains formatting issues on purpose.

## Current starter state

At the time of writing, the starter repository already supports:

- `npm start`
- `npm run build`
- `npm test`
