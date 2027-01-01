<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0a0f1e,50:1e2a78,100:6d7cff&height=200&section=header&text=DevSpace&fontSize=48&fontColor=ffffff&fontAlignY=38&desc=Keep%20project%20talk%20with%20the%20project&descAlignY=58&descSize=16&animation=fadeIn" width="100%" alt="DevSpace"/>

<a href="https://github.com/RameenZulfi">
  <img src="https://readme-typing-svg.demolab.com?font=Space+Mono&size=15&duration=3000&pause=800&color=6D7CFF&center=true&vCenter=true&multiline=true&repeat=true&width=600&height=60&lines=A+workspace+for+student+developers;Tasks+%7C+Deadlines+%7C+Group+Chat+%7C+Git+Help" alt="Typing animation"/>
</a>

<br/>

![JavaScript](https://img.shields.io/badge/Frontend-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-1e2a78?style=for-the-badge&logo=javascript&logoColor=white)
![Node](https://img.shields.io/badge/Backend-Node%20%C2%B7%20Express-3d7fff?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-ffc53d?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Prototype-ff6b6b?style=for-the-badge)

</div>

---

## 📖 Overview

**DevSpace** is a collaboration workspace for developers and student programmers. It aims to keep project tasks, deadlines, group chat and Git help in one place, away from casual messaging apps.

> The interface is a working demo. Only account sign-up has a backend so far, and the page is not connected to it yet.

---

## 🏗️ Architecture

```text
┌──────────────────────────────┐        ┌──────────────────────────────┐
│          FRONTEND            │        │           BACKEND            │
│  Home · Account screens      │  ···►  │  server.js (Express)         │
│  Dashboard · Chat · ASA      │  not   │  routes/auth.js (sign-up)    │
│                              │  yet   │  data/users.js (in memory)   │
└──────────────────────────────┘ linked └──────────────────────────────┘
```

---

## ✨ Features

| Feature | What it does today |
|---|---|
| 🌗 **Day and night** | Switches the theme |
| 🔐 **Account screens** | Log in and create account (demo only) |
| ✅ **Tasks** | Add tasks and change status (reset on reload) |
| 💬 **Group chat** | Send messages in a sample project |
| 🤖 **ASA** | Set answers for `clone`, `commit`, `push`, `pull`, `branch`, `reset` |
| 🛠️ **Sign-up API** | Hashes the password and stores the user in memory |

---

## 🚀 Getting Started

**Requirements:** [Node.js](https://nodejs.org) and a web browser

```bash
git clone <your-repo-url>
cd <repo-folder>/backend
npm init -y                      # only if package.json is missing
npm install express bcryptjs
node server.js
```

Open <http://localhost:3000>.

---

## 🔌 API

`POST /api/signup` with `name`, `email` and `password`

| Status | Meaning |
|:---:|---|
| 201 | Account created |
| 400 | A field is missing |
| 409 | Email already registered |

---

## 📁 Project Structure

```
devspace/
├── backend/
│   ├── server.js         # Starts the server
│   ├── routes/auth.js    # Sign-up route
│   └── data/users.js     # Temporary user list
├── frontend/
│   ├── index.html        # Page, with the styles and scripts it uses
│   ├── css/styles.css    # Empty for now
│   ├── js/               # Script copies, not loaded yet
│   └── fonts/
├── docs/
├── LICENSE
└── README.md
```

---

## 👥 Team

<div align="center">

| <img src="https://img.shields.io/badge/Rameen%20Zulfi-1e2a78?style=for-the-badge" alt="Rameen Zulfi"/> | <img src="https://img.shields.io/badge/Adina%20Ather-3d7fff?style=for-the-badge" alt="Adina Ather"/> |
|:---:|:---:|

</div>

---

## 🔭 Roadmap

- [x] Home page and sample dashboard
- [x] Sign-up API
- [ ] Connect the account screens to the backend
- [ ] Database
- [ ] Real-time group chat
- [ ] Deadline extension requests
- [ ] GitHub repository linking

---

## 📄 License

Released under the [MIT License](LICENSE). © 2026 Adina Ather and Rameen Zulfi.

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:6d7cff,50:1e2a78,100:0a0f1e&height=120&section=footer" width="100%" alt=""/>

</div>