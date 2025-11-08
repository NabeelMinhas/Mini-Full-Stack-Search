# Mini Full-Stack Search

A compact search application built with React, Express, and TypeScript that retrieves and displays top matches from a local JSON dataset.

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Development**: Concurrent dev servers with hot reload

### Project Structure
```
mini-search/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API client
│   │   ├── types/          # TypeScript types
│   │   └── App.tsx         # Main app component
│   └── package.json
│
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   └── index.ts        # Server entry point
│   ├── data/
│   │   └── faqs.json       # Search dataset
│   └── package.json
│
└── package.json            # Root scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mini-search
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install all dependencies (client + server)**
   ```bash
   npm run install:all
   ```

### Running the Application

**Start both client and server concurrently:**
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

**Or run individually:**
```bash
# Run only backend
npm run dev:server

# Run only frontend
npm run dev:client
```

## 🔌 API Documentation

### POST /api/search

Search for FAQs based on a query string.

**Endpoint:** `http://localhost:5000/api/search`

**Request Body:**
```json
{
  "query": "trust badges"
}
```

**Success Response (200):**
```json
{
  "results": [
    {
      "id": "1",
      "title": "Trust badges near CTA",
      "body": "Adding trust badges near the primary CTA increased signups by 12%."
    }
  ],
  "summary": "Adding trust badges near the primary CTA increased signups by 12%.",
  "sources": ["1"]
}
```

**Empty Query Error (400):**
```json
{
  "error": "Query is required"
}
```

**No Matches (200):**
```json
{
  "results": [],
  "message": "No matches found for your query"
}
```

**Server Error (500):**
```json
{
  "error": "Internal server error"
}
```

## 🎯 Features

### Core Features
- ✅ Full-text search across FAQ dataset
- ✅ Relevance-based ranking (top 3 results)
- ✅ Keyword scoring with title/body weighting
- ✅ Case-insensitive matching
- ✅ Loading states
- ✅ Empty states
- ✅ Error handling

### Bonus Features
- ✅ Combined summary of top matches
- ✅ Source IDs in response

## 🧪 Testing the Search

### Test Cases

1. **Query: "trust badges"**
   - Expected: Item #1 as top result
   - Validates: Correct relevance ranking

2. **Empty query**
   - Expected: 400 error
   - Validates: Input validation

3. **Query: "nonexistent"**
   - Expected: Empty results with friendly message
   - Validates: No-match handling

4. **Query: "form"**
   - Expected: Item #2 as top result
   - Validates: Body content matching

## 🧠 Search Algorithm

The search engine uses a **keyword-based scoring system**:

1. **Query Processing**: Lowercase normalization, tokenization
2. **Scoring Weights**:
   - Exact phrase match in title: +10 points
   - Exact phrase match in body: +5 points
   - Individual term in title: +3 points per occurrence
   - Individual term in body: +1 point per occurrence
3. **Result Selection**: Top 3 by score, descending order

### Example
Query: `"trust badges"`
- Item #1 title contains "trust badges" → Score: 10 (phrase) + 6 (2 terms × 3) = 16
- Item #2 body contains "badges" → Score: 0 (no phrase) + 1 (1 term) = 1

Result: Item #1 ranks first ✅

## 📁 Dataset

The search operates on `/server/data/faqs.json` containing 5 FAQ items about A/B testing and conversion optimization.

## 🔐 Environment Variables

### Server (.env)
```
PORT=5000
NODE_ENV=development
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000
```

**Note**: `.env` files are gitignored. Use `.env.example` as a template.

## 🛠️ Development

### Tech Choices & Rationale

| Technology | Reason |
|------------|--------|
| **React** | Component-based architecture, easy state management |
| **Vite** | Fast dev server, HMR, modern tooling |
| **Express** | Lightweight, flexible, perfect for simple APIs |
| **TypeScript** | Type safety, better developer experience |
| **Axios** | Promise-based HTTP client with good error handling |

### Code Structure Principles
- Separation of concerns (routes, services, components)
- Type-safe API contracts
- Server-side search (data security)
- No external dependencies for core search logic

## 📦 Build for Production

```bash
# Build server
cd server && npm run build

# Build client
cd client && npm run build

# Run production server
cd server && npm start
```

## 🤝 Assumptions Made

1. Dataset is small (5 items) - no need for indexing/caching
2. Simple keyword matching is sufficient (no fuzzy search)
3. Top 3 results are adequate for UI display
4. No authentication/authorization required
5. Single-threaded Node.js is sufficient for traffic

## 📊 Acceptance Criteria Coverage

| Criteria | Status | Implementation |
|----------|--------|----------------|
| "trust badges" returns item #1 | ✅ | Title weighting in scoring |
| Max 3 results, ordered | ✅ | `.slice(0, 3)` after sorting |
| Empty query → 400 | ✅ | Express middleware validation |
| No matches → empty array | ✅ | Filter by score > 0 |
| Bonus: summary + sources | ✅ | Post-processing in API route |

## 📝 License

ISC

## 👤 Author

Your Name

---

**Built with ❤️ using React + Express + TypeScript**

