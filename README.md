# Adasa — Photography Blog

A responsive Arabic photography blog built with React, Vite, and React Router.

## Features

- Home page for the photography blog
- Blog listing with search and category filtering
- Grid and list display modes
- Pagination with six posts per page
- Dynamic blog details pages
- Custom 404 page
- Local JSON data (no backend/API required)
- Arabic right-to-left layout

## Tech Stack

- React
- Vite
- React Router
- Lucide React
- CSS

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Installation

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal.

### Production Build

```bash
npm run build
npm run preview
```

## Routes

- `/` — Home
- `/blog` — Blog listing
- `/blog/:id` — Blog details
- Unknown routes — 404 page

## Project Structure

```text
adasa-assignment/
├── index.html
├── package.json
├── README.md
└── src/
```

## Notes

This project uses local JSON data for blog content. No external API or backend is required.
