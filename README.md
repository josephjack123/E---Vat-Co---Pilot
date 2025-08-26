# E-VAT Co-Pilot (Phase 1 — Smart VAT Calculator)

A simple, beginner-friendly React Native + Expo app that helps small businesses in Ghana quickly calculate 15% VAT offline.

## Tech
- React Native + Expo (Managed)
- No backend/API calls in Phase 1 (works offline)

## Run the app (Expo Go)
1. Ensure Node.js LTS is installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Use the Expo Go app on your iOS/Android device to scan the QR code from the terminal/Expo UI.

## App Flow
- Home → Calculator → Results
- Enter amount, app computes 15% VAT and total
- Handles blank/invalid input

## Design & Theme
- Ghana-inspired colors (Gold, Green, Black, White)
- Rounded cards and buttons, modern and sleek

## Project Structure
```
App.js
src/
  components/
  screens/
  theme/
  utils/
```

## Future Phases (Placeholders in code)
- Navigation upgrade (react-navigation)
- Data persistence & history
- User authentication
- Cloud sync & analytics
- Localization (beyond English)

## License
MIT 
