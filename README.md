# Hunter: the Reckoning Character Sheet

An interactive digital character sheet for Hunter: The Reckoning 5th Edition. The app keeps character creation and play tracking together in one focused, responsive web interface.

## Features

- Editable identity fields, including name, concept, chronicle, cell, drive, creed, ambition, and desire
- Clickable Physical, Social, and Mental attribute ratings
- Clickable skill ratings with editable specialities
- Edges and perks, advantages and flaws, and a weapons and combat table
- Health and Willpower trackers with superficial and aggravated damage states
- Despair, Conviction, and experience tracking
- Session notes and character reset controls
- Multiple saved characters in browser local storage
- Character switching, creation, duplication, and deletion
- JSON export for the active character or every saved character

## Local Development

### Requirements

- Node.js
- npm

### Run the app

```bash
npm install
npm run dev
```

Vite prints the local development URL, normally `http://localhost:5173/`.

### Build for production

```bash
npm run build
npm run preview
```

## Saving and Exporting

Character changes are saved automatically in the browser's local storage. Use the saved-character selector in the sheet header to switch between characters.

The header provides two JSON export options:

- **Export Active** downloads the selected character.
- **Export All** downloads every saved character in one JSON file.

## Technology

- React
- TypeScript
- Vite
- Zustand
