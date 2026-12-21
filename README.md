# MediRemind – Medicine Reminder App (React Native + Expo)

## Run on your phone from your laptop (5 minutes)
1. Install Node.js LTS (https://nodejs.org) on your laptop.
2. Install **Expo Go** on your phone (Play Store / App Store).
3. In this folder run:
   npm install
   npx expo install --fix      # aligns package versions with the current Expo Go
   npx expo start
4. Scan the QR code with Expo Go (Android) or the Camera app (iPhone). Phone and laptop must be on the same Wi‑Fi.
   If Wi‑Fi blocks it: `npx expo start --tunnel`

## Build a real installable APK
   npm i -g eas-cli && eas login && eas build -p android --profile preview

## Features
- Daily repeating local notifications per dose time (works offline)
- Taken / Skip tracking + 7‑day adherence score
- Drug name autocomplete – RxNorm (NIH, open API)
- Drug purpose, dosage, warnings, side effects – openFDA labels (open API)
- Interaction warning when a label mentions your other medicines
- Course duration (auto stops showing after end date)
- JSON backup export, all data stored on device (AsyncStorage)

Disclaimer: informational only, not medical advice.

## Easiest real-app build: GitHub (no Expo account, no Android Studio)
1. Create a free GitHub account, make a new repository, and upload ALL files of this folder (keep the .github folder).
2. Open the repository -> Actions tab -> "Build Android APK" -> Run workflow.
3. Wait ~10-15 min, open the finished run, download the "MediRemind-apk" artifact (a zip containing the .apk).
4. Send the .apk to your phone, tap it, allow "Install unknown apps", and install.
