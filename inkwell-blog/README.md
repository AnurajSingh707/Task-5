# Inkwell — Responsive Editorial Blog Website

A clean, modern, internship-ready blog website built with **vanilla HTML, CSS, and JavaScript** featuring separate files and zero build tools.

## Features
- **Featured Story & Responsive Grid:** Editorial homepage with a hero featured article and responsive 3-column/2-column/1-column blog cards.
- **Categories, Tags & Instant Search:** Filter articles by category pills, hashtag chips, or live keyword search.
- **Load More Pagination:** Smooth incremental article loading with a results counter and filter reset.
- **Individual Article Detail Pages:** Dynamic `post.html?id=...` pages with full readable content, tags, **social sharing buttons**, **related article suggestions**, and a **Local Storage comment section**.
- **Dark Mode & Responsive Navigation:** Persistent Light/Dark theme toggle, sticky blurred navbar, mobile hamburger menu, and footer.

## Folder Structure
- `index.html` — Homepage with featured post, filters, article grid, newsletter, and footer
- `post.html` — Individual article detail page with sharing, related posts, and comments
- `style.css` — Responsive layouts, typography, and light/dark theme tokens
- `data.js` — Sample blog articles dataset
- `script.js` — Homepage search, category/tag filtering, pagination, and theme logic
- `post.js` — Detail page rendering, related articles, social share, and `localStorage` comments

## How to Run
1. Extract `inkwell-blog.zip`.
2. Open `index.html` in any modern web browser.
