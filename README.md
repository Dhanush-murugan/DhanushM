# Dhanushspices

A modern food ordering web app built with React, Firebase, Firestore, Tailwind CSS, localStorage persistence, fake UPI checkout, and PDF invoice generation.

## Features

- Google Sign-In with Firebase Authentication
- Firestore food items with automatic starter menu fallback
- Modern responsive food cards
- LocalStorage cart, favorites, and ratings
- Search and category filter
- Fake UPI payment simulation
- Invoice PDF download after order
- Transparent glass-style auth page

## Project structure

```text
src/
  components/
  context/
  data/
  firebase/
  hooks/
  pages/
  utils/
```

## Run locally

```bash
npm install
npm run dev
```

## Firestore collection

Use the collection name:

```text
foodItems
```

Each document can contain fields like:

```json
{
  "id": "hyderabadi-biryani",
  "name": "Royal Hyderabadi Biryani",
  "price": 289,
  "category": "Biryani",
  "image": "https://images.unsplash.com/...",
  "description": "Fragrant basmati rice layered with dum-cooked masala.",
  "rating": 4.8,
  "prepTime": "25 min",
  "spiceLevel": "Medium"
}
```

If Firestore is empty or its rules block reads/writes, the app still works by showing built-in starter dishes from `src/data/sampleFoods.js`.
