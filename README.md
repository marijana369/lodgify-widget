# Lodgify Grouped Tasks – Technical Test

This project is my solution for the Lodgify frontend test.  
The goal was to build a grouped checklist widget with:

- A progress bar based on weighted task values  
- Expandable/collapsible groups  
- Task checkboxes  
- Clean HTML/CSS without UI libraries  
- A simple and readable React structure  

Everything you see works and is fully clickable.

---

## 🚀 How to run it

1. Install dependencies:
npm install


2. Start the project:
npm run dev


3. Open the URL printed in the terminal (usually http://localhost:5173)

---

##  How the progress works

Each task has a “value”.  
The progress is calculated with:
normalisedValue = (taskValue * 100) / sumOfAllValues


Completed tasks add their weighted value to the total progress.

---

##  Structure

- `App.jsx` – data fetching + app state  
- `ProgressWidget.jsx` – progress bar + groups list  
- `GroupAccordion.jsx` – collapsible group container  
- `TaskRow.jsx` – individual checkbox row  
- `App.css` – all styling written manually  

---

## Notes

I focused on keeping the solution simple, clean, and easy to understand, following the instructions of the assignment (KISS principle, no UI libraries, readable code).






