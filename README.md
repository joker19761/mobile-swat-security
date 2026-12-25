# Near & Far

A native iOS and Android dating discovery app prototype built with Expo and React Native. Explore demo profiles nearby or switch to Anywhere to meet people open to long-distance dating.

## Run the app

```sh
cd app
npm install
npm start
```

Use the Expo Go app to scan the QR code, or run `npm run ios` / `npm run android` with the corresponding development environment.

## Prototype notes

- The app is for adults 18 and over.
- The age confirmation is a prototype prompt, not identity or age verification.
- Profiles, likes, and conversations are sample data; there is no account system, matching backend, or messaging service.
- Likes and privacy settings are stored only in app memory and reset when the app restarts.
- Location is manual and approximate in this prototype. It does not request GPS access or reveal an exact location.
- Profile photos are loaded from Unsplash URLs and require an internet connection.