# To-Do List App

A simple vanilla JavaScript to-do list with local storage persistence.

## Features

- Add tasks
- Edit existing tasks
- Delete individual tasks
- Mark tasks as completed
- Clear completed tasks
- Clear all tasks
- Auto-sort tasks alphabetically
- Persist tasks in `localStorage` using the key `taskList`

## Tech Stack

- HTML
- CSS
- JavaScript (no frameworks)

## Project Structure

```text
.
|-- index.html
|-- main.css
`-- main.js
```

## How to Run

1. Clone or download this project.
2. Open `index.html` in your browser.

No build step or dependencies are required.

## How Data Is Stored

- Tasks are stored in the browser with:
  - Key: `taskList`
  - Value: JSON array of objects
- Each task object looks like:

```json
{
  "text": "Buy milk",
  "completed": false
}
```

## Notes

- Sorting is case-insensitive based on `localeCompare`.
- Clearing browser storage for this site will remove saved tasks.
