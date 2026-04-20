# FSD Assignment 06

## Problem Statements
1. Student Course Dashboard using ReactJS — displays available courses, conditional display of course status, styled with Bootstrap.
2. Product Inventory Viewer using ReactJS — displays products, highlights stock availability, styled with Bootstrap.

## Tech Stack
- ReactJS (with Vite)
- React Router DOM (for navigation between projects)
- Bootstrap 5 (for styling)

## How to Run
```bash
npm install
npm run dev
```
Open the URL shown (usually http://localhost:5173)

## Routes
- `/` — Home page with two project options
- `/courses` — Student Course Dashboard (Q1)
- `/products` — Product Inventory Viewer (Q2)

## Features
### Q1. Student Course Dashboard
- Pre-loaded sample courses
- Add new courses via form
- Conditional status badges (Ongoing / Completed / Upcoming) with different colors and messages

### Q2. Product Inventory Viewer
- Pre-loaded sample products
- Add new products via form
- Stock availability highlighted with row colors (green = in stock, yellow = low stock, red = out of stock)

## Project Structure
- `src/Home.jsx` — Landing page with project selection
- `src/CourseDashboard.jsx` — Q1 component
- `src/ProductInventory.jsx` — Q2 component
- `src/App.jsx` — Routing setup
