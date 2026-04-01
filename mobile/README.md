# Mobile App

Expo-based React Native client for the existing `backend/` API.

## Supported flow

This mobile app is wired to the current backend's `School` login and school-side data APIs:

- `POST /api/auth/schoolLogin`
- `GET/POST/DELETE /api/classes`
- `GET/POST/PUT/DELETE /api/students`

## Setup

1. Install dependencies:

```bash
cd mobile
npm install
```

2. Create your environment file:

```bash
cp .env.example .env
```

3. Set `EXPO_PUBLIC_API_URL` for your target:

- Android emulator: `http://10.0.2.2:5000/api`
- iOS simulator: `http://localhost:5000/api`
- Real device on same Wi-Fi: `http://YOUR_COMPUTER_IP:5000/api`

4. Start backend:

```bash
npm run dev:backend
```

5. Start mobile app:

```bash
npm run dev:mobile
```

## Notes

- The backend already accepts bearer tokens, so the app stores token and user securely with Expo Secure Store.
- Student photo upload is not yet enabled in mobile UI, but existing photo URLs render correctly.
- If you test on a real device, make sure the backend server is reachable from your LAN and firewall settings allow the port.
