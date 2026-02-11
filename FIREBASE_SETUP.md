# Firebase Setup Instructions

## Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name (e.g., "todo-app")
4. Click "Create Project"

## Step 2: Create Web App
1. Click the web icon (</>) in the Firebase console
2. Register app with a nickname (e.g., "todo-web")
3. Copy the Firebase config object

## Step 3: Update firebase.js
1. Open `src/firebase.js`
2. Replace the firebaseConfig with your actual config from step 2
3. Keep apiKey, authDomain, projectId, etc.

Example config location:
```
Project Settings → Your apps → Web → Firebase SDK snippet → Config
```

## Step 4: Enable Authentication
1. In Firebase Console, go to Authentication
2. Click "Get Started"
3. Enable "Email/Password" provider
4. Save

## Step 5: Create Firestore Database
1. In Firebase Console, go to Firestore Database
2. Click "Create Database"
3. Choose "Start in test mode" (for development)
4. Create in us-central1

## Step 6: Set Firestore Rules (for testing)
In Firestore → Rules, use:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Done!
Your Firebase backend is now connected to the app!
