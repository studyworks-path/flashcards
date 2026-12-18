# My Flash Cards

Students make their own flash cards and review them with spaced repetition. Part of the same family as Name That Pathology, Drug Bag, CAD, Six Step and First Responder Fit.

Live at https://studyworks-path.github.io/flashcards/

- Cards, pictures and progress stay on the student's own device (IndexedDB, "myFlashCards"). There's no sign-in and nothing is sent anywhere.
- `core.js` holds the data and the scheduler (FSRS). `app.js` is the home, decks, browse, stats and settings screens. `make.js` is the card editor. `play.js` is reviews, quizzes and games. `share.js` and `deckfiles.js` handle links, files and backups.
- `station-kit.js` is the same shared file the other apps use. This app's credits are under `station.cards.v1`.
- First Responder Fit opens this app with `?fit` on its rest timer, and reads `flashcards.summary` to show how many cards are due.
