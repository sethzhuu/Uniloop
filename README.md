# UniLoop Athens

UniLoop is a responsive, front-end prototype for student car sharing around Athens universities. It uses plain HTML, CSS, and JavaScript; there is no build step or framework.

## Run the app

- **Local:** Open `index.html` directly in a modern browser. The app uses relative `styles.css` and `script.js` files and works from `file://`.
- **GitHub Pages:** Publish the repository root as the Pages source.

The Google Fonts stylesheet is optional; system sans-serif fallbacks keep the app usable without a network connection. Demo account, university, stars, trip history, and walkthrough preferences are saved in browser `localStorage`. Use **Reset Demo Data** in Profile to restore the initial demo.
OR
Open URL:https://uniloop-ruddy.vercel.app
## V2 changelog

- Added prominent parking rules, penalties, a navigation Rules entry, and mandatory parking-rule consent before unlocking a reserved car.
- Added a six-screen first-visit coach-mark tour, Skip Tour controls, and a header button to replay it.
- Upgraded return with a simulated GPS zone toggle, blocked restricted-zone completion, an AI-recommended drop-off bonus, photo preview/retake, and photo confirmation.
- Added automatic +10-star credit for an eligible return, a reward explainer, and working 50-star redemption for a €2 ride discount or five-minute waitlist priority.
- Added university student demo/sign-in onboarding, Athens university selection, working map zoom, vehicle filters, and price/battery sorting.
- Persisted student demo state, rewards, ride history, and tour preferences.
- Split the app into `index.html`, `styles.css`, and `script.js` for direct local and GitHub Pages use.

## Demo behavior and core rules

- UniLoop is presented as a student-only service. Sign-in checks an academic email for the selected university in the browser; this is a demo check, not real identity verification.
- Reservations hold a vehicle for 10 minutes.
- Temporary parking is limited to 10 cumulative minutes per ride; billing continues during the pause.
- Returning to a valid AI-recommended public-street spot awards +10 stars once per ride after the return photo is confirmed.
- 50 stars can be redeemed for either a €2 ride discount or five-minute waitlist priority.
- Private garages, underground/enclosed parking, and gated/restricted areas are prohibited. The prototype simulates warnings and does not apply real account suspensions, towing fees, billing, GPS/geofence enforcement, photo review, or vehicle locks.
