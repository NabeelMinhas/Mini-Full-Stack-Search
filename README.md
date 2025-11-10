# 🔍 Mini Full-Stack Search

A professional, full-featured search application built with React, Express, and TypeScript. Features a modern UI with real-time search, intelligent ranking, and comprehensive error handling.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

## 🎥 Live Demo

**[📺 Watch Demo Video](https://jam.dev/c/0bbdddee-5d15-4a0a-8e19-d56d54187ef9)** - See the application in action with full search functionality!

## ✨ Features

### 🎯 Core Functionality
- ✅ **Smart Search Algorithm** - Keyword-based scoring with relevance ranking
- ✅ **Top 3 Results** - Maximum of 3 most relevant results per search
- ✅ **Real-time Validation** - Instant feedback on empty queries
- ✅ **Error Handling** - Comprehensive error states (400, 500)
- ✅ **No External Dependencies** - Pure JavaScript search logic

### 🎨 Professional UI/UX
- ✅ **Modern Design** - Professional gradient header with pattern overlay
- ✅ **Elevated Search Bar** - Card-based design with focus animations
- ✅ **Interactive Results** - Smooth hover effects and micro-interactions
- ✅ **5 UI States** - Idle, Loading, Success, Empty, Error
- ✅ **Fully Responsive** - Mobile-first design, works on all devices
- ✅ **Accessibility** - ARIA labels, keyboard navigation, screen reader support

### 🌟 Bonus Features
- ✅ **Smart Summary** - 2-3 sentence combined summary of top results
- ✅ **Source Tracking** - Shows source IDs for each result
- ✅ **Animated States** - Bounce, shake, and fade animations
- ✅ **Premium Styling** - Gradient buttons, shadows, and transitions

## 🚀 Quick Start

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation & Setup

**Step 1: Clone the repository**
   ```bash
   git clone <repository-url>
   cd mini-search
   ```

**Step 2: Install all dependencies**
   ```bash
npm install              # Install concurrently
npm run install:all      # Install client + server dependencies
   ```

**Step 3: Set up environment variables (Optional)**
   ```bash
# Server environment (defaults work out of the box)
cp server/.env.example server/.env

# Client environment (defaults work out of the box)
cp client/.env.example client/.env
```

**Step 4: Start the application**
```bash
npm run dev
```

This single command starts both servers concurrently:
- 🎨 **Frontend**: http://localhost:5173
- ⚡ **Backend**: http://localhost:5000
- 🏥 **Health Check**: http://localhost:5000/health

### Alternative: Run Individually

```bash
# Terminal 1 - Backend only
npm run dev:server

# Terminal 2 - Frontend only
npm run dev:client
```

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 19.1 + TypeScript 5.9 + Vite 7.1
- **Backend**: Node.js + Express 4.18 + TypeScript 5.3
- **HTTP Client**: Axios 1.6
- **Dev Tools**: Nodemon, ts-node, Concurrently

### Project Structure
```
mini-search/
├── client/                      # React Frontend (Port 5173)
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchInput.tsx      # Search input with validation
│   │   │   ├── SearchInput.css      # Elevated card styling
│   │   │   ├── SearchResults.tsx    # Results display with states
│   │   │   └── SearchResults.css    # Professional card design
│   │   ├── services/
│   │   │   └── api.ts               # Axios API client
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript interfaces
│   │   ├── App.tsx                  # Main application
│   │   ├── App.css                  # App layout styles
│   │   ├── index.css                # Global styles & variables
│   │   └── main.tsx                 # React entry point
│   ├── .env.example                 # Environment template
│   └── package.json
│
├── server/                      # Express Backend (Port 5000)
│   ├── src/
│   │   ├── routes/
│   │   │   └── search.ts            # POST /api/search endpoint
│   │   ├── services/
│   │   │   └── searchService.ts     # Search algorithm & ranking
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript interfaces
│   │   └── index.ts                 # Express server setup
│   ├── data/
│   │   └── faqs.json                # FAQ dataset (5 items)
│   ├── .env.example                 # Environment template
│   └── package.json
│
├── package.json                 # Root scripts for dev workflow
└── README.md
```
