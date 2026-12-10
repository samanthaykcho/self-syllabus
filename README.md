# Self Syllabus

A personal planner that treats ambitious goals like courses. Each project gets assignment-style tasks with due dates, and the Schedule tab shows what's overdue, due today and due this week.

## Planning features (no API key needed)

- **Quick plan:** enter a goal, a finish date, your hours per week and the kind of goal. The app spreads a standard set of steps across the time you have as dated assignments.
- **Plan with Claude:** the app writes a request that includes your goal and current schedule, and copies it for you. Paste it into claude.ai (or any AI chatbot), copy the reply back into the app, and it becomes a plan card.
- **What should I do today?** picks your three most urgent tasks, or copies a request so Claude can advise you.

Plans show as cards: uncheck or re-date anything, then press Add.

## Data and reminders

- Tasks and projects are saved in your browser (localStorage). Each person and each browser has its own list, and nothing is sent to a server.
- Reminders use browser notifications and arrive while a Self Syllabus tab is open.

## Run it

- **Online:** open the GitHub Pages link for this repository.
- **On your computer:** with Node.js installed, run `npm start` in this folder and open http://localhost:5178. Or open `index.html` directly in a browser (reminders need http://localhost or https).

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript).
- `icon.svg`: the app icon.
- `server.js`: an optional local preview server with no dependencies.
