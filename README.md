# UniLoop Athens

UniLoop is a responsive, front-end prototype for student car sharing around Athens universities. It uses plain HTML, CSS, and JavaScript; there is no build step or framework.

## Run the app
Live URL: https://uniloop-ruddy.vercel.app

The app can also run locally from a web server, for example Live Server in VS
Code. The app needs a web server because it loads `model/uniloop_knn.json` with
`fetch`; opening `index.html` directly will not load the model.

## Synthetic data

- The fleet has 40 cars.
- The synthetic interaction table has 10,000 interactions.
- 1,984 students have interactions.
- The booked rate is 40.5%.
- The dataset is reproducible with the deterministic generator (seed 2026).

From the repository root, regenerate it with:

```bash
python3 data/synthetic/generate_uniloop_data.py
```

See [data/synthetic/README.md](data/synthetic/README.md) for dataset and generator
details.

## Model

`model/train_knn.ipynb` implements a user-based k-NN recommender by hand with
pandas and NumPy; sklearn is used only for metrics. The match between two users
is `1 - average(7 gaps)`. The seven gaps are for preferred color, preferred
size, preferred seats, preferred drive type, trip purpose, hourly budget, and
stars.

The recommender keeps the K closest students, drops students who were never
shown the vehicle, and takes the match-weighted average of their booked values.
If nobody can vote, it uses the overall booked rate. `K = 200` was chosen on
validation users.

The separate test-user results were:

| Method | Accuracy | ROC AUC |
| --- | ---: | ---: |
| k-NN (K = 200) | 67.4% | 0.739 |
| Vehicle average | 58.3% | 0.553 |
| Majority class | 58.4% | 0.500 |

## App connection

`script.js` loads `model/uniloop_knn.json` in the browser, and `recommender.js` calculates the app's recommendations. The recommendation panel, called "Βρες το ιδανικό όχημα" (Find My Best Match) in the app, includes trip purpose and hourly budget.

## Demo behavior and core rules

- UniLoop is presented as a student-only service. Sign-in checks an academic email for the selected university in the browser; this is a demo check, not real identity verification.
- Reservations hold a vehicle for 10 minutes.
- Temporary parking is limited to 10 cumulative minutes per ride; billing continues during the pause.
- Returning to a valid AI-recommended public-street spot awards +10 stars once per ride after the return photo is confirmed.
- 50 stars can be redeemed for either a €2 ride discount or five-minute waitlist priority.
- Private garages, underground/enclosed parking, and gated/restricted areas are prohibited. The prototype simulates warnings and does not apply real account suspensions, towing fees, billing, GPS/geofence enforcement, photo review, or vehicle locks.

## V2 changelog

- Added prominent parking rules, penalties, a navigation Rules entry, and mandatory parking-rule consent before unlocking a reserved car.
- Added a six-screen first-visit coach-mark tour, Skip Tour controls, and a header button to replay it.
- Upgraded return with a simulated GPS zone toggle, blocked restricted-zone completion, an AI-recommended drop-off bonus, photo preview/retake, and photo confirmation.
- Added automatic +10-star credit for an eligible return, a reward explainer, and working 50-star redemption for a €2 ride discount or five-minute waitlist priority.
- Added university student demo/sign-in onboarding, Athens university selection, working map zoom, vehicle filters, and price/battery sorting.
- Persisted student demo state, rewards, ride history, and tour preferences.
- Split the app into `index.html`, `styles.css`, and `script.js` for easier maintenance.

## Issues fixed in this version

- Training took over 24 minutes because similarities were recomputed. The
  notebook now completes the relevant training selection in under 1 second.
- Fixed invisible badge text.
- Fixed the stretched map.
- Fixed available counts to exclude locked cars.
- Fixed the welcome screen appearing after refresh.
- Fixed badges appearing on the wrong cars after sorting.
- Fixed pending €2 ride discounts not changing the fare.
- Improved mobile layout.
- Translated the remaining English interface text into Greek.
- Active reservations and rides are now restored after a page refresh.
- Search now works in Greek and English, with or without accents.

## Known issues

### 1. A car that breaks a chosen preference can still rank high

**What it is:** A car can rank highly even if it breaks a chosen preference,
for example an automatic car when Manual is chosen. k-NN ranks by similar
students' votes, not by hard preference filters.

**What we tried:** We tested K values from 10 to 400. The app shows which
preferences each car matches and shows a note when no visible unlocked car
matches all selected preferences.

### 2. Some cars have few votes

**What it is:** Some cars have few votes because each student saw about 5 of
the 40 cars.

**What we tried:** We chose K = 200 instead of a small K, use the overall
booked rate if nobody can vote, and show the number of voters on each card.

### 3. Synthetic data may not represent real students

**What it is:** The model learned from synthetic data, so its accuracy does not
prove that it works for real students.

**What we tried:** We tested on separate students and compared k-NN with two
baselines.

### 4. Five-minute waitlist priority is only a demo reward

**What it is:** Five-minute waitlist priority only deducts stars.

**What we tried:** We fixed the other 50-star reward, so the €2 discount now lowers the fare of the next ride. Waitlist priority could not be fixed the same way, because it needs a server that shares one waitlist between all users, and this app runs only in the browser.

### 5. Several important services are simulated

**What it is:** GPS, payment, photo review, car locks, and student verification
are simulated.

**What we tried:** We built simulated versions instead: a restricted-zone switch, a photo preview and confirmation step, a demo lock, a demo receipt, and a check of the academic email domain. Real versions need a server and outside services, which this front-end app does not have.

### 6. Some map cars are covered on small tablets

**What it is:** On screens about 430 to 760 px wide, the cards at the top of the map cover some car markers. All cars are still available in the list.

**What we tried:** On phones we show only 6 icon markers and moved them below the cards, which fixed the problem there. We have not adapted this layout for small tablets yet.

### 7. The model does not learn from new bookings

**What it is:** The app uses a fixed model file. New bookings made in the app do not change the recommendations.

**What we tried:** The recommendations are recalculated when the user's preferences, budget or stars change. Learning from all users' bookings needs a server that collects them, and then the notebook must be run again.

### 8. Car positions on the map are not real

**What it is:** Cars are placed in fixed slots on an illustrated map, so a car can move to another place when the recommendation order changes.

**What we tried:** We used fixed slots to stop the markers from overlapping with a 40-car fleet. Real positions need GPS data and a real map service.

### 9. User data stays in one browser

**What it is:** Stars and ride history do not appear on another device, and they are lost if the browser data is cleared.

**What we tried:** We save them in the browser's local storage, so they remain after a refresh. Sharing them between devices needs a server and real accounts.
