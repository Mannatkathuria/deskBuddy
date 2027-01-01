# 📚 Desk Buddy – Student Productivity Dashboard

**Desk Buddy** is a comprehensive productivity hub built with **React.js**, designed to help students streamline their academic life. From tracking course progress to managing study sessions with a themed To-Do board, this dashboard brings everything into one cohesive interface.

This project showcases component-based architecture, efficient state management, and data persistence using frontend best practices.

---

## 🚀 Preview

![Dashboard Screenshot](./src/assets/homepage.png)
![Time Tracker](./src/assets/timetracker.png)
![To Do Section](./src/assets/todo.png)
![Leave Tracker](./src/assets/leavetracker.png)

---

## ✨ Features

- 🔐 **Authentication**: Functional Sign Up & Login system.
- 📊 **Course Tracking**: Visualize academic progress with dynamic progress bars.
- ⏱️ **Study Time Tracker**: Integrated Start/Stop/Reset timer for deep work sessions.
- ⚡ **Harry Potter–Themed To-Do Board**: Manage tasks with a touch of magic.
- 📅 **Study Schedule**: Plan your daily study timetable with subject tags, custom time slots, day-by-day schedule views, and completion tracking.
- 📅 **Leave Tracker**: Log absences with a calendar view and visual donut charts.
- 💾 **Persistent Storage**: All data is saved to `localStorage`, so your progress stays even after a refresh.
- 📱 **Responsive Design**: Clean UI optimized for various screen sizes.

---

## 🧠 Tech Stack

| Layer        | Technology                            |
| :----------- | :------------------------------------ |
| **Frontend** | React.js                              |
| **Styling**  | CSS3 (Custom Properties)              |
| **Storage**  | LocalStorage API                      |
| **Icons**    | FontAwesome / Lucide React (optional) |

---

## 📂 Folder Structure

```text
src/
├── assets/       # Screenshots and illustration
├── components/   # Reusable UI components
├── constants/    # Course configuration
├── hooks/        # useStoredState
├── lib/          # Storage and sign-in helpers
├── pages/        # Views
├── App.jsx
└── index.jsx
```

## 🛠️ Getting Started

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/Mannatkathuria/deskBuddy.git
cd deskBuddy
npm ci
npm start
```

The app runs at http://localhost:3000.

| Command          | Purpose                    |
| :--------------- | :------------------------- |
| `npm start`      | Development server         |
| `npm test`       | Run tests once             |
| `npm run lint`   | ESLint                     |
| `npm run format` | Format with Prettier       |
| `npm run build`  | Production build in build/ |

## 🔒 Limitations

All data, including the account, stays in your browser. The sign-in screen is not real security.
Passwords are stored as salted hashes, and there is no password recovery. The contact form does not
send anything yet.

## 🖼️ Credits

Sign-in illustration by [vectorjuice / Freepik](https://www.freepik.com).

## 👩‍🎓 Authors

Created with ❤️ by Sabeena
a project built to bridge the gap between UI design and frontend logic, especially for engineering students.
