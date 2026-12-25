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

## 🔐 Privacy, Security & Permissions

TabNest (`v1.2.0`)is designed with user control and minimal permissions in mind.
TabNest is an independent project of Harshit Tiwari developed under Kuhit Developers.

### Permissions Explained

| Permission | Type | Why It Is Needed |
|---|---|---|
| `tabs` | Required | Reads open `http(s)` tab titles and URLs in the current window when saving/updating workspaces, and creates/activates tabs when restoring a workspace. |
| `storage` | Required | Stores saved workspaces, theme preference, and optional AI configuration locally via `chrome.storage.local`. |
| `optional_host_permissions` | Optional (per-origin) | Requested only when you enable Custom AI API and save/test a provider (`generativelanguage.googleapis.com`, `api.openai.com`, `api.groq.com`, `openrouter.ai`, custom `https://` endpoints, or `http://localhost` / `http://127.0.0.1`). Chrome MV3 requires `https://*/*` in `optional_host_permissions` to allow arbitrary custom HTTPS endpoints, but TabNest **only ever requests permission for the exact single origin** you enter. Unused origins are revoked automatically when you change endpoints, disable AI, or clear data. |

### Supported AI Configuration Options

| Provider | Protocol | Default Endpoint | Default Model |
|---|---|---|---|
| Google Gemini | Gemini Native | `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` | `gemini-2.5-flash` |
| OpenAI | OpenAI-Compatible | `https://api.openai.com/v1/chat/completions` | `gpt-4o-mini` |
| Groq | OpenAI-Compatible | `https://api.groq.com/openai/v1/chat/completions` | `llama-3.3-70b-versatile` |
| OpenRouter | OpenAI-Compatible | `https://openrouter.ai/api/v1/chat/completions` | `openai/gpt-4o-mini` |
| Custom | OpenAI-Compatible | User-provided `https://` URL or `http://localhost` / `http://127.0.0.1` | User-provided model ID |

### Data Handling & Privacy Disclosures

- **Offline by default:** No external network requests are made unless you explicitly enable **Custom AI API**.
- **Local storage only:** Workspaces, theme preference, and optional AI configuration are stored in `chrome.storage.local` (with theme ID cached in `localStorage` for flash-free loading). TabNest has no backend servers, analytics, or telemetry.
- **Minimal AI transmission:** When Custom AI API is enabled, **only the typed natural-language command** (plus system formatting instructions and model name) is sent to your selected provider. Saved workspace names, tab titles, and tab URLs are never transmitted.
- **No silent API key reuse:** Changing the AI provider or endpoint origin requires entering a fresh API key for both Save and Test Connection.
- **Fallback confirmation:** If an AI request fails and the offline parser takes over, mutating or destructive commands (`save`, `update`, `rename`, `delete`) require your confirmation before executing.
- **User control & deletion:** Use **Settings → Clear All Local Data** at any time to permanently remove saved workspaces, AI settings/API key, theme preference, and granted optional host permissions. Uninstalling the extension also removes all locally stored data.

### Known Limitations

- **API keys at rest:** User-provided API keys are stored in `chrome.storage.local` without encryption (protected only by Chrome/OS profile permissions). Only use TabNest on a trusted browser profile.
- **IPv6 loopback literals:** Chrome's extension match-pattern parser does not support raw IPv6 literals (`http://[::1]/*`). Use `http://localhost` or `http://127.0.0.1` for local servers.
- **AI request/response limits:** AI prompts are limited to `500` characters, responses are capped at `16 KB`, and output tokens are capped (`256` standard / `1024` reasoning models).
- **No built-in cloud sync:** Workspaces are stored locally in the current Chrome profile only.

### Troubleshooting

- **Host permission denied / missing:** Open **Settings → Add / Manage API Key** and click **Save API Key** or **Test Connection** to grant access to that provider origin.
- **Provider or endpoint changed error:** For security, enter a new API key whenever switching providers or changing the endpoint origin.
- **401 / 403 / 404 / 429 errors:** Verify your API key, provider permissions, model name, endpoint URL, and quota limits.
- **AI unavailable fallback prompt:** Check your internet connection or API key. You can confirm or cancel the offline-parsed action directly from the prompt, or switch back to **Offline Mode**.

Review your chosen AI provider's privacy policy before connecting an external AI service.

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