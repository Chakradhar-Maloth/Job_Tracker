# 🚀 Job Tracker

**Job Tracker** is a streamlined, full-stack application designed to help job seekers organize, track, and manage their job applications. Transitioning away from unstructured spreadsheets, Job Tracker offers a central Kanban-style pipeline, automated description formatting, inline editing, and job importing utilities.

---

## 🛠️ Tech Stack

*   **Frontend**: React 19 (Vite, HMR), TailwindCSS v4, ES6+ JavaScript.
*   **Backend**: Node.js, Express.js.
*   **Database**: MongoDB (managed via Mongoose ODM).
*   **Dev Tools**: Nodemon (backend auto-refresh), Concurrently (multi-server runner), ESLint.

---

## ✨ Features

-   **Pipeline Board**: Track applications across stages: *Bookmarked*, *Applying*, *Applied*, *Interviewing*, *Negotiating*, *Accepted*, *Rejected*.
-   **Inline Excel-like Editing**: Click and edit values (e.g., location, salary, deadlines) directly in the tracking board to instantly save changes to the database.
-   **Advanced Description Segmenter**: Pasting complex job descriptions automatically parses them into clean sections like *Requirements*, *Responsibilities*, *Excitement*, and *About the Company*.
-   **Discover & Import**: Simulate search queries and import job listings directly from interactive mock boards to your pipelines with a single click.
-   **Batch Operations**: Fast select, archive, restore, and delete mechanisms for single or multi-job workflows.
-   **Responsive & Polished UI**: Clean dashboard aesthetics, detailed side panels, interactive star excitement rating scales, and smooth feedback animations.

---

## 📁 Project Structure

```text
├── backend/
│   ├── src/
│   │   ├── config/      # Database connections (MongoDB Mongoose config)
│   │   ├── models/      # Job schema declaration
│   │   └── routes/      # REST API endpoints (jobRoutes)
│   ├── .env             # Backend variables (Port, Mongo URI)
│   ├── server.js        # Express app initializer
│   └── package.json
├── src/                 # React UI
│   ├── assets/          # Icons & static assets
│   ├── components/      # UI components (Dashboard, Navbar, Add, JobSearch, etc.)
│   ├── App.jsx          # Root component managing page routes and CRUD states
│   ├── index.css
│   └── main.jsx
├── vite.config.js       # Vite configuration with API Proxy setup
├── package.json         # Workspace scripts & dependencies
└── README.md
```

---

## ⚡ Setup & Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) and [MongoDB](https://www.mongodb.com/) installed and running locally.

### 1. Clone the repository
```bash
git clone https://github.com/your-username/Job_Tracker.git
cd Job_Tracker
```

### 2. Configure Environment Variables
Navigate into the `backend` directory and create a `.env` file:
```bash
cd backend
touch .env
```
Add the following configuration inside `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job_tracker
```

### 3. Install Dependencies
Install dependencies for both root (frontend) and backend workspaces:
```bash
# Install frontend & workspace dependencies
npm install

# Install backend dependencies
cd backend && npm install
cd ..
```

### 4. Run the Project Locally
You can run both the frontend and the Express backend concurrently using the root package script:
```bash
npm run dev
```

-   **Frontend Server**: Runs on `http://localhost:5173`
-   **Backend Server**: Runs on `http://localhost:5000`
-   *Vite's proxy maps `/api/*` requests from front-end code to the backend server automatically.*
