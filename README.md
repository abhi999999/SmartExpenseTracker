# Smart Expense Tracker

A production-ready React and Firebase expense dashboard with authentication, Firestore-backed expenses, budget alerts, insights, prediction, charts, and CSV export.

## Folder Structure

```text
src/
  components/
  context/
  firebase/
  pages/
  utils/
```

## Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com.
2. Enable Authentication, then turn on the Email/Password provider.
3. Create a Firestore database.
4. Register a Web App in Firebase project settings.
5. Copy `.env.example` to `.env` and fill in your Firebase web config values.

```bash
cp .env.example .env
```

## Firestore Collections

The app uses these collections:

- `users`
- `expenses`
- `budgets`

Each expense document includes:

- `userId`
- `amount`
- `category`
- `description`
- `date`
- `createdAt`

Suggested Firestore rules:

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, update, delete: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null && request.auth.uid == userId;
    }

    match /expenses/{expenseId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }

    match /budgets/{budgetId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

When prompted during `firebase init hosting`, use `dist` as the public directory and configure it as a single-page app.
