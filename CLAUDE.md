# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Layout

The app lives in `stories-nextjs/` (Next.js 12, React 18, Mantine 5, plain JavaScript). Run all commands from that directory. The repo root also holds `documentation/` (static HTML) and an empty `test/` folder; `README.md` is the Bitbucket template. There is no test runner and no linter configured.

## Commands

```
cd stories-nextjs
npm install      # postinstall copies node_modules/tinymce into public/tinymce (wipes that dir first)
npm run dev      # next dev
npm run build
npm start        # next start -p 3001
```

## Architecture

One Next.js app serves both the public site (`pages/index.js`, `articles`, `projects`, `author`, `[slug].js`, ...) and the admin console (`pages/admin/*`). Admin pages are a list at `pages/admin/<entity>/index.js` plus an add/edit form at `<entity>/[id].js`. The form treats `id === 'create'` as a new record, otherwise it loads the record and calls `modify*`, or `save*` for new ones.

All backend calls go through a layered service module in `services/`:
- `dataService.js` is the HTTP layer (axios, plus `fetch` for patch, delete and head). It builds URLs as `${SERVER}/api/<route>`, attaches the `Bearer` token from `sessionStorage` (`auth-token`), and exposes `get/post/put/patch/destroy`. The API server base URL is **hardcoded** at the top of the file (`http://localhost:9092`, with the production proxy commented out). Switch it there for other environments.
- `admin.js` holds admin CRUD wrappers (`getX/saveX/modifyX/deleteX`) for the admin pages.
- `client.js` holds the public-site data fetching and page-properties helpers, plus subscribe/unsubscribe.
- `constants.js`, `utils.js`, `crypto.js` (encrypt/decrypt for passwords) and `scriptTags.js` are supporting helpers.

Auth flow: the login page encrypts the password and posts it to the Next API route `pages/api/auth.js`. That route decrypts it and calls the backend `users/authenticate`. The user role and author id are also stored in `sessionStorage`.

Shared UI: `components/common/layer.js` is the admin shell (Mantine `AppShell` with side nav). `components/notification/notify` is the toast helper used after saves. Forms are plain controlled components using Mantine inputs, with a `validate()` that drives the Save button's disabled state.

## Gotchas

- `next.config.js` sets `compiler.removeConsole: true`, so `console.log` is stripped from production builds. It also pins `generateBuildId` to `'1.0.0'`.
- `/rss.xml`, `/sitemap.xml` and `/ads.txt` are rewritten to `assets.openkode.io`.
- Source files use CRLF line endings. Preserve them when editing programmatically.
- The subscribers endpoints are `subscriptions` in `services/admin.js`. A subscription has `name`, `emailAddress`, `subscribed` and `unsubscribedAt`. `pages/api/auth.js` still maps `emailId` from the login body to `emailAddress` for the backend.
