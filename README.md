# 🚀 Deploying a React App to Firebase Hosting

A step-by-step guide to host your React frontend on Firebase Hosting.

---

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) installed
- A [Firebase account](https://console.firebase.google.com/)
- A React project (created with Create React App or Vite)

---

## 🔧 Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

---

## 🔐 Step 2: Login to Firebase

```bash
firebase login
```

This opens a browser window to authenticate with your Google account.

To verify login:

```bash
firebase login:list
```

---

## 🏗️ Step 3: Build Your React App

```bash
npm run build
```

This generates a `build/` folder (or `dist/` for Vite) with the production-ready files.

---

## 🔥 Step 4: Initialize Firebase in Your Project

Run the following in your project root:

```bash
firebase init
```

During setup, select the following options:

| Prompt | Answer |
|---|---|
| Which Firebase features? | ✅ Hosting |
| Select project | Choose your existing project or create new |
| Public directory | `build` (or `dist` for Vite) |
| Configure as single-page app? | `Yes` |
| Overwrite `build/index.html`? | `No` |

This creates two files:
- `firebase.json` — Hosting configuration
- `.firebaserc` — Links your project ID

---

## 📁 Step 5: Verify Your `firebase.json`

Your `firebase.json` should look like this:

```json
{
  "hosting": {
    "public": "build",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**",
        "headers": [
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      }
    ]
  }
}
```

> The `rewrites` rule ensures React Router works correctly by redirecting all routes to `index.html`.

---

## 🔗 Step 6: Link Your Firebase Project

Check if project is set:

```bash
firebase use
```

If no project is active, link one:

```bash
firebase use --add
```

Or set it directly using your Project ID:

```bash
firebase use your-project-id
```

> Find your Project ID in [Firebase Console](https://console.firebase.google.com/) → ⚙️ Settings → Project Settings.

Your `.firebaserc` file should look like:

```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

---

## 🚀 Step 7: Deploy

```bash
firebase deploy
```

Or build and deploy in one command:

```bash
npm run build && firebase deploy
```

After a successful deploy, Firebase will output your live URL:

```
✔ Deploy complete!
Hosting URL: https://your-project-id.web.app
```

---

## 🛠️ Useful Commands

| Command | Description |
|---|---|
| `firebase deploy` | Deploy to production |
| `firebase deploy --only hosting` | Deploy only hosting |
| `firebase serve` | Test locally before deploying |
| `firebase hosting:channel:deploy preview` | Deploy to a preview/staging URL |
| `firebase open hosting:site` | Open live site in browser |
| `firebase projects:list` | List all Firebase projects |

---


- Always run `npm run build` before deploying to ensure the latest changes are included.
- For **Vite** projects, set the public directory to `dist` instead of `build`.
- Firebase Hosting serves your app over HTTPS by default with a free SSL certificate.