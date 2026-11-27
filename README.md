# 🎯 Student Internship Tracker — InternTrack

> **ABESEC Ghaziabad** | CSE — Section CSE-11  
> Full Stack Development (FSD) Project | ©️ 2026

A React-based Student Internship Tracker that helps students explore internship opportunities, manage applications, track application statuses, schedule interviews, and monitor their internship journey through an interactive dashboard.

---

## 🚀 Live Deployment

🔗 **Render URL:** _[To be updated after Render deployment]_

---

## 🔑 Login Credentials

| Role      | Email                   | Password      | Access Level                              |
|-----------|-------------------------|---------------|------------------------------------------|
| **Admin** | `admin@abesec.ac.in`    | `admin123`    | Full access — manage all internships      |
| **Student** | `student@abesec.ac.in` | `student123`  | Personal dashboard — track own internships |

> **Note:** You can also create a new account via the **Sign Up** page, or use the quick-login buttons on the login page.

---

## ✨ Features

- **🔐 Authentication** — Login / Signup with role-based access (Admin & Student)
- **📊 Dashboard** — Visual stats cards, recent activity timeline, upcoming deadlines
- **📋 Application Tracker** — Add, edit, delete internship applications
- **🔄 Status Tracking** — Wishlist → Applied → Interview → Offered → Rejected
- **🔍 Search & Filter** — Real-time search by company/role/location + filter by status
- **💾 Data Persistence** — All data saved in `localStorage`
- **📱 Responsive Design** — Works on desktop, tablet, and mobile
- **🎨 Dark Theme** — Modern dark UI with smooth animations

---

## 🛠️ Tech Stack

| Technology     | Purpose                              |
|----------------|--------------------------------------|
| **React 19**   | UI library — components, hooks, state |
| **JavaScript** | Core language (JSX)                   |
| **Vite**       | Build tool & dev server               |
| **CSS3**       | Custom styling, animations, responsive |
| **localStorage**| Client-side data persistence         |

---

## 📁 Project Structure

```
internship-tracker/
├── public/
├── src/
│   ├── components/
│   │   ├── AuthPage.jsx          # Login & Signup with role-based auth
│   │   ├── Dashboard.jsx         # Stats + activity + deadlines
│   │   ├── Footer.jsx            # ABESEC branding + team info
│   │   ├── Header.jsx            # Navigation + college branding
│   │   ├── InternshipForm.jsx    # Add/edit modal form
│   │   └── InternshipList.jsx    # Searchable, filterable card list
│   ├── App.jsx                   # Main state management + routing
│   ├── App.css                   # All component styles
│   ├── index.css                 # Global reset + CSS variables
│   └── main.jsx                  # React entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🏗️ Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Run

```bash
# Clone the repository
git clone https://github.com/abhinavkumar786/Student-Internship-Tracker.git

# Navigate to project directory
cd Student-Internship-Tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

---

## 👨‍💻 Developed & Maintained By

| Name              | Branch & Section |
|-------------------|-----------------|
| **Abhinav Kumar** | CSE — CSE-11    |
| **Abhay Uttam**   | CSE — CSE-11    |

### 🚀 Full Stack Development Team

©️ 2026 **ABESEC Ghaziabad**. All Rights Reserved.
