# TabNest

<p align="center">
  <img src="assets/banner.png" alt="TabNest Banner" width="100%">
</p>

<div align="center">

### Save. Organize. Restore.

**A smarter way to manage browser workspaces using natural language.**

<p>
  <img src="https://img.shields.io/badge/Chrome-Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white">
  <img src="https://img.shields.io/badge/Manifest-V3-34A853?style=for-the-badge">
  <img src="https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/AI-Bring_Your_Own_Key-8B5CF6?style=for-the-badge">
</p>

**Your browser. Your workspaces. Your choice of AI.**

</div>

---

## 📚 Table of Contents

- [About](#-about)
- [Why TabNest?](#-why-tabnest)
- [Features](#-features)
- [AI and Offline Mode](#-ai-and-offline-mode)
- [Tech Stack](#-tech-stack)
- [How It Works](#-how-it-works)
- [Screenshots](#-screenshots)
- [Demo](#-demo)
- [Installation](#-installation)
- [Example Commands](#-example-commands)
- [Project Structure](#-project-structure)
- [Roadmap](#-roadmap)
- [Privacy and Security](#-privacy-and-security)
- [Acknowledgements](#-acknowledgements)

---

## 📖 About

TabNest is a Chrome extension designed to make browser workspace management easier.

It allows you to save, organize, update, rename, delete and restore browser workspaces using simple natural language commands.

Instead of manually bookmarking individual websites or reopening tabs one by one, you can manage entire browsing sessions through one interface.

For example:

```text
Save current tabs as Study

Open Study

Rename Study to Semester 1

Add current tabs to Study

Delete Shopping
```

TabNest combines local command processing with optional AI integration to make workspace management more flexible.

---

## 💡 Why TabNest?

We often keep dozens of browser tabs open while studying, researching, coding or working on different projects.

Managing those tabs manually can become frustrating.

Traditional bookmarks are useful, but they don't provide a simple way to save and restore an entire working session.

**TabNest solves this problem by turning browser workspace management into simple commands.**

---

## ✨ Features

| Feature | Description |
|---|---|
| 💾 Save Workspace | Save currently opened browser tabs |
| 🚀 Restore Workspace | Reopen a saved workspace |
| ✏️ Rename Workspace | Change workspace names |
| 🗑️ Delete Workspace | Remove saved workspaces |
| ➕ Update Workspace | Add current tabs to an existing workspace |
| 🤖 Natural Language | Manage workspaces using everyday commands |
| ⚡ Offline Mode | Process supported commands without an external AI API |
| 🔌 Custom AI | Connect your preferred supported AI provider |
| 🔄 Fallback Processing | Fall back to local parsing when AI processing fails |
| 🎨 Themes | Customize the extension's appearance |
| 🗂️ Workspace Management | View and manage saved workspaces |

---

## 🤖 AI and Offline Mode

TabNest is designed to offer flexibility instead of depending entirely on one AI provider.

### Offline Mode

TabNest includes a local command parser that handles supported workspace operations without requiring an external AI API.

### Bring Your Own AI

Users can configure their preferred supported AI provider through the Settings panel.

Configuration includes:

- API endpoint
- API key
- Model selection

TabNest can also fall back to its local parser when an AI request fails.

**Your AI configuration stays under your control.**

---

## 🛠 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Browser APIs | Chrome Tabs API, Chrome Storage API |
| Extension Architecture | Chrome Extension Manifest V3 |
| AI Integration | Configurable AI API endpoints |
| Local Processing | JavaScript command parser |
| Version Control | Git and GitHub |

---

## ⚙️ How It Works

```text
       USER
         |
         ▼
 Natural Language Command
         |
         ▼
  Command Processing
         |
    ┌────┴────┐
    ▼         ▼
 Local AI    External AI
 Parser      Provider
    │         │
    └────┬────┘
         ▼
  Structured Command
         |
         ▼
  Workspace Manager
         |
    ┌────┴────┐
    ▼         ▼
 Chrome Tabs  Chrome Storage
    │         │
    └────┬────┘
         ▼
 Workspace Action
```

---

## 📸 Screenshots

<div align="center">

| Home Interface | AI Command |
|:---:|:---:|
| <img src="assets/home.png" width="420" alt="TabNest home interface"> | <img src="assets/command.png" width="420" alt="TabNest command interface"> |

| Workspace Output |
|:---:|
| <img src="assets/output.png" width="420" alt="TabNest workspace output"> |

</div>

---

## 🎥 Demo

<div align="center">

### See TabNest in Action

[![Full Project Demo](https://img.shields.io/badge/▶️_Full_Project_Demo-Watch_Here-red?style=for-the-badge)](https://www.youtube.com/watch?v=PlbmFMz2Avk)

[![Short Demo](https://img.shields.io/badge/⚡_60_Second_Demo-Watch_Here-blue?style=for-the-badge)](https://youtube.com/shorts/wQXzRMaGhj4)

</div>

---

## 🚀 Installation

You can run TabNest locally using Chrome's Developer Mode.

### 1. Clone the repository

```bash
git clone https://github.com/kuhit-digitals/TabNest.git
```

### 2. Open Chrome Extensions

Navigate to:

```text
chrome://extensions
```

### 3. Enable Developer Mode

Turn on Developer Mode in the Chrome Extensions page.

### 4. Load TabNest

Click **Load unpacked** and select the cloned TabNest project folder.

### 5. Configure AI (Optional)

Open TabNest's Settings panel and configure your preferred supported AI provider.

You can also use the built-in offline command processing without configuring an external AI provider.

### 6. Start managing your workspaces!

---

## 💬 Example Commands

Try commands such as:

```text
Save current tabs as Study

Open Study

Rename Study to Semester 1

Add current tabs to Study

Delete Semester 1

Save current tabs as Web Development

Open Web Development
```

---

## 📂 Project Structure

```text
TabNest/
│
├── assets/
│   ├── banner.png
│   ├── command.png
│   ├── home.png
│   └── output.png
│
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
│
├── ai.js
├── background.js
├── manifest.json
├── popup.css
├── popup.html
├── popup.js
├── storage.js
├── tabs.js
├── theme.js
└── README.md
```

---

## 🗺️ Roadmap

Some ideas being considered for future development:

- ☁️ Cloud Synchronization
- 📤 Workspace Import and Export
- 🔍 Workspace Search
- 🤖 AI Workspace Suggestions
- 🎤 Voice Commands
- ⌨️ Keyboard Shortcuts
- 👥 Workspace Sharing
- 🌐 Cross-Browser Support

---

## 🔐 Privacy and Security

TabNest is designed with user control in mind.

- Workspace information is stored locally using Chrome storage.
- API credentials are stored locally in the extension's settings.
- External AI requests are made when users configure and use an AI provider.
- Only the command sent for AI processing is transmitted to the selected provider.

Review the provider's privacy policy before connecting an external AI service.

---

## 🙏 Acknowledgements

Built using:

- Google Chrome Extension APIs
- JavaScript
- Supported AI provider APIs
- Open-source developer tools

---

<div align="center">

### Made with ❤️ and a lot of debugging.

**TabNest**

*Save • Organize • Restore*

If you find TabNest useful, consider giving this repository a ⭐.

</div>