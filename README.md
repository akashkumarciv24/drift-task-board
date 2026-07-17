# Drift — Task Board

A lightweight Kanban board built with vanilla HTML, CSS, and JavaScript. Organize tasks across three stages, drag cards between columns, and everything persists automatically in your browser.

## Features

- **Three-column workflow:** Backlog → In Motion → Shipped
- **Drag and drop:** move cards between columns with native HTML5 drag events
- **Add tasks:** quick-entry modal with title and optional description
- **Delete tasks:** remove a card with one click
- **Persistence:** board state is saved to `localStorage`, so it survives page refreshes
- **Responsive:** collapses to a single column on smaller screens

## Tech Stack

- HTML5 (semantic structure)
- CSS3 (custom properties, grid layout, no framework)
- Vanilla JavaScript (no libraries — native Drag and Drop API + localStorage)

## Running it

No build step required. Just open `index.html` in a browser, or serve it locally:

```bash
cd kanban-board
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Project structure

```
kanban-board/
├── index.html   # structure
├── style.css    # styling and layout
├── script.js    # state, rendering, drag-and-drop logic
└── README.md
```

## Author

**Akash Kumar**
