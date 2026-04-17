# Portfolio

This portfolio website is built with Angular 21 using standalone components and Tailwind CSS.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run start
```

3. Open the app in your browser:

```text
http://localhost:4200
```

## Production build

Build the app for production:

```bash
npm run build
```

The compiled browser output is available at `dist/portfolio/browser`.

## Firebase Hosting deployment

1. Install Firebase CLI if needed:

```bash
npm install -g firebase-tools
```

2. Login to Firebase:

```bash
firebase login
```

3. Initialize hosting for this project if not already initialized:

```bash
firebase init hosting
```

When asked, set the public directory to:

```text
dist/portfolio/browser
```

Choose `Yes` for single-page app rewrite support.

4. Deploy to Firebase Hosting:

```bash
firebase deploy
```

## Update links

Replace the placeholder resume link and contact links in `src/app/hero/hero.html` and `src/app/contact/contact.html` with your real resume, LinkedIn, and GitHub URLs.
