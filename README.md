# 🎬 Motion Maker Studio

An AI-powered animation content creation platform built with **Next.js 16**, **TypeScript**, and **React 19**. Motion Maker Studio streamlines the animation production pipeline — from script writing to storyboard generation — all in one unified workspace.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![License](https://img.shields.io/badge/License-Private-red)

---

## ✨ Features

### 🎯 Project Management
- Create, edit, and manage animation projects
- Dashboard with project cards showing status and metadata
- Credit-based system for AI generation usage

### 🧙 Smart Project Wizard
- Multi-step creation wizard with three paths:
  - **Script-first** — start with an AI-generated or custom script
  - **Storyboard-first** — jump straight into visual planning
  - **Blank project** — full creative freedom
- Visual style presets: Realistic, Anime, Comic, Watercolor
- Reference image upload support

### ✍️ Script Editor
- Professional screenplay-format editor
- Bold, italic, and alignment formatting controls
- AI-powered script generation from text prompts

### 🎬 Storyboard & Shot Editor
- Automatic script-to-shot parsing (camera types, locations, durations)
- Per-shot AI image generation
- Shot reordering with drag support
- Camera type detection: Wide, Medium, Close-Up, Tracking, Aerial, etc.

### 🖥️ Multi-View Editor
- **Storyboard** — visual grid of all shots with generated images
- **Timeline** — sequential shot arrangement with duration control
- **Script** — full screenplay editing view
- **Directing** — shot-by-shot direction and notes

### 🗣️ Lip Sync (Planned)
- Dedicated lip sync page for character animation

---

## 🛠️ Tech Stack

| Layer        | Technology              |
|-------------|------------------------|
| Framework   | Next.js 16 (App Router) |
| Language    | TypeScript 5           |
| UI Library  | React 19               |
| Styling     | CSS Modules            |
| Icons       | Lucide React           |
| IDs         | uuid                   |
| Storage     | localStorage           |

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home (redirects to /projects)
│   ├── projects/           # Project dashboard
│   ├── project/[id]/       # Individual project editor
│   ├── lipsync/            # Lip sync page
│   ├── styles/             # Style explorer page
│   └── globals.css         # Global styles & design tokens
├── components/
│   ├── dashboard/          # ProjectCard component
│   ├── editor/             # EditorView (storyboard, timeline, script, directing)
│   ├── layout/             # Header with navigation
│   ├── ui/                 # Reusable Button & Modal components
│   └── wizard/             # CreateProjectWizard (multi-step)
├── contexts/
│   └── ProjectContext.tsx  # Global state management (useReducer)
├── services/
│   ├── aiService.ts        # AI script & image generation
│   ├── projectService.ts   # Project CRUD operations
│   └── storageService.ts   # localStorage abstraction
├── types/
│   └── project.ts          # TypeScript interfaces (Project, Shot, Scene, etc.)
└── utils/
    └── constants.ts        # App-wide constants & config
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/jayesh-2210/motion-maker-studio.git

# Navigate to the project directory
cd motion-maker-studio

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server (with Turbopack)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 📝 Available Scripts

| Script         | Command           | Description                     |
|---------------|-------------------|---------------------------------|
| `dev`         | `npm run dev`     | Start development server        |
| `build`       | `npm run build`   | Create production build          |
| `start`       | `npm start`       | Run production server            |
| `lint`        | `npm run lint`    | Run ESLint                       |

---

## 🧩 Core Architecture

### State Management
The app uses React's `useReducer` + Context API via `ProjectContext` for global state, supporting actions: `SET_PROJECTS`, `ADD_PROJECT`, `UPDATE_PROJECT`, `DELETE_PROJECT`, `SET_CREDITS`, and `SET_LOADING`.

### Data Persistence
All project data is persisted to `localStorage` through a typed `storageService` abstraction, making the app fully functional without a backend.

### AI Services
The `aiService` module provides:
- **Script generation** — generates screenplays from text prompts
- **Shot image generation** — creates storyboard images per shot
- **Script parsing** — intelligently parses screenplay format into structured shots with camera types, locations, and durations

> Currently running in **mock mode** with placeholder responses. Ready for real AI API integration (OpenAI, Stability AI, etc.).

---

## 🗺️ Roadmap

- [ ] Real AI API integration (OpenAI / Gemini for scripts, DALL-E / Flux for images)
- [ ] Lip sync character animation
- [ ] Audio & voiceover integration
- [ ] Export to video formats
- [ ] Cloud storage & collaboration
- [ ] User authentication

---

## 📄 License

This is a private project. All rights reserved.

---

<p align="center">
  Built with ❤️ using Next.js, TypeScript & React
</p>
