# Adasa — Photography Blog 📸

A modern, responsive Arabic photography blog built with React, Vite, and React Router.

## 🌐 Live Demo

**[Visit Adasa Photography Blog](https://adasa-photography-blog-rho.vercel.app/)**

## 📌 About The Project

Adasa is an Arabic photography blog designed to provide photography enthusiasts with helpful articles, tutorials, and practical tips.

The website features a modern dark interface, golden accents, and a fully responsive RTL layout.

## ✨ Features

- Responsive design for desktop and mobile.
- Arabic RTL user interface.
- Home page with featured photography content.
- Blog listing with search functionality.
- Category filtering.
- Grid and list display modes.
- Pagination with six posts per page.
- Dynamic blog details pages.
- Custom 404 error page.
- Local JSON data management.
- Client-side navigation using React Router.

## 🛠️ Tech Stack

- React
- Vite
- JavaScript (ES6+)
- React Router
- Lucide React
- CSS
- JSON

## 📂 Project Structure

```text
adasa-photography-blog/
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── README.md
└── src/
    ├── components/
    │   ├── Layout.jsx
    │   └── PostCard.jsx
    ├── data/
    │   └── posts.json
    ├── pages/
    │   ├── Home.jsx
    │   ├── Blog.jsx
    │   ├── BlogDetails.jsx
    │   └── NotFound.jsx
    ├── App.jsx
    ├── main.jsx
    └── style.css
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/sandy-mohamed/adasa-photography-blog.git

cd adasa-photography-blog

npm install

npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## 🔗 Application Routes

| Route | Description |
|---|---|
| `/` | Home Page |
| `/blog` | Blog Listing |
| `/blog/:id` | Blog Details |
| Unknown routes | Custom 404 Page |

## 🚀 Deployment

The project is deployed using Vercel and connected to GitHub for deployment updates.

**Live Website:**  
https://adasa-photography-blog-rho.vercel.app/

## 👨‍💻 Developer

**Sandy Mohamed**

GitHub: [@sandy-mohamed](https://github.com/sandy-mohamed)

---

⭐ If you like this project, feel free to explore it and give it a star!



## Project Screenshots

### Homepage
![Homepage](./01-homepage-hero.png)

### Blog Listing
![Blog Listing](./02-blog-listing.png)

### Pagination
![Pagination](./03-blog-pagination.png)

### Article Details
![Article Details](./04-article-details.png)

### Search and Filter
![Search](./05-search-filter.png)
