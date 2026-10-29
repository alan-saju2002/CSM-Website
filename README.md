# ✝️ Catholic Students Movement (CSM) - SJCET Palai Unit

Official website of the **Catholic Students Movement (CSM)** unit at **St. Joseph's College of Engineering and Technology (SJCET), Palai** (Autonomous).

> **Motto:** *"Change the World by Changing Me"*

---

## 🌟 Overview

The Catholic Students Movement (CSM) at SJCET Palai is dedicated to fostering spiritual nourishment, leadership excellence, moral integrity, and social responsibility among engineering students.

This modern, responsive single-page web application provides:
- **Comprehensive Unit Information:** History, vision, mission, and unit aims.
- **Unit Activities & Milestones:** Inaugurations, retreats, choir, Malayattoor pilgrimage, Velankanni pilgrimage, and elderly home community outreach.
- **Office Bearers Directory:** Profiles, roles, and contacts of the 2026 student council and staff coordinators.
- **Interactive Photo Gallery:** Filterable media gallery with modal lightbox preview.
- **Theme Customization:** Instant Dark Mode / Light Mode switcher with local storage persistence.
- **Event Registration / RSVP:** Modal flow for unit events and prayer retreats.
- **Direct Community Links:** Integrated WhatsApp group and official YouTube channel links.

---

## 🚀 Quick Start / Running Locally

### Option 1: Python Dev Server (Recommended)
Run the included zero-dependency dev server:
```bash
python serve.py
```
Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Option 2: Direct Browser Launch
Simply double-click `index.html` or open it with Google Chrome, Microsoft Edge, or Firefox.

### Option 3: Vite (Optional)
If Node.js is installed:
```bash
npm install
npm run dev
```

---

## 📂 Project Structure

```text
csm-website/
├── index.html                 # Main single-page web application
├── serve.py                   # Python local HTTP dev server
├── package.json               # Vite configuration / dependencies
├── .gitignore                 # Git ignore rules
├── README.md                  # Project documentation
├── src/
│   ├── main.js                # Routing, theme toggle, lightbox, interactive logic
│   └── style.css              # Custom styling, responsive design, animations
└── public/
    └── images/                # Logos, emblems, banner graphics, and event gallery
```

---

## 🎨 Technology Stack

- **Markup:** HTML5 (Semantic structure, SEO meta tags, accessible ARIA roles)
- **Styling:** Vanilla CSS3 (Custom design tokens, CSS Grid, Flexbox, glassmorphism, responsive breakpoints)
- **Scripting:** Modern Vanilla JavaScript (ES6+ modules, history hash routing, modal dialogs)
- **Fonts & Icons:** Google Fonts (*Cinzel*, *Cormorant Garamond*, *Plus Jakarta Sans*) & FontAwesome 6
