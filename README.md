# React Todo List App

A simple todo list built with React and Vite.

## Features

- Add todos
- Toggle complete/incomplete
- Delete tasks
- Filter: All / Active / Completed
- Clear all completed tasks
- Task count summary

## Getting Started

### Prerequisites

- Node.js 18+ (or latest LTS)

### Install dependencies

```bash
cd d:/g/react
npm install
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

- `index.html` - HTML template
- `src/main.jsx` - App entry point
- `src/App.jsx` - Todo app component
- `src/index.css` - styles

## Notes

- This app uses native `crypto.randomUUID()` for task IDs; if you need legacy browser support, replace with another ID generator.
- You can extend storage with `localStorage` for persistence.
