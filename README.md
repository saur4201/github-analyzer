# GitHub Profile Analyzer API

A backend service built with Node.js, Express.js, and MySQL that analyzes GitHub user profiles using the GitHub public API and stores useful insights in a database.

## Tech Stack
- **Node.js** — Runtime environment
- **Express.js** — Web framework
- **MySQL** — Database
- **GitHub REST API** — Third-party API for fetching profile data
- **Axios** — HTTP client

## Features
- Fetch and analyze any GitHub user's public profile
- Store insights like repos count, followers, stars, most used language, account age
- View all analyzed profiles
- View a single profile by username
- Delete a profile from the database
- Auto-updates profile data if analyzed again

---

## Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/github-profile-analyzer.git
cd github-profile-analyzer
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup MySQL Database
Open MySQL and run:
```sql
CREATE DATABASE IF NOT EXISTS github_analyzer;
USE github_analyzer;

CREATE TABLE IF NOT EXISTS profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(200),
  bio TEXT,
  avatar_url VARCHAR(500),
  github_url VARCHAR(500),
  location VARCHAR(200),
  company VARCHAR(200),
  blog VARCHAR(500),
  email VARCHAR(200),
  public_repos INT DEFAULT 0,
  followers INT DEFAULT 0,
  following INT DEFAULT 0,
  total_stars INT DEFAULT 0,
  most_used_language VARCHAR(100),
  account_age_days INT DEFAULT 0,
  analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 4. Configure Environment Variables
```bash
cp .env.example .env
```
Edit `.env` with your MySQL credentials:
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=github_analyzer
GITHUB_TOKEN=your_github_token  # optional but recommended
```

> **GitHub Token:** Get a free token from https://github.com/settings/tokens  
> It increases API rate limit from 60 to 5000 requests/hour.

### 5. Start the Server
```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

Server runs at: `http://localhost:3000`

---

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

---

### 1. Analyze & Store a GitHub Profile
```
POST /api/profiles/analyze/:username
```
Fetches data from GitHub API and stores it in MySQL.

**Example:**
```bash
curl -X POST http://localhost:3000/api/profiles/analyze/torvalds
```

**Response:**
```json
{
  "success": true,
  "message": "Profile of 'torvalds' analyzed and stored successfully!",
  "data": {
    "username": "torvalds",
    "name": "Linus Torvalds",
    "public_repos": 7,
    "followers": 230000,
    "total_stars": 25000,
    "most_used_language": "C",
    "account_age_days": 5200
  }
}
```

---

### 2. Get All Stored Profiles
```
GET /api/profiles
```

**Example:**
```bash
curl http://localhost:3000/api/profiles
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [...]
}
```

---

### 3. Get Single Profile
```
GET /api/profiles/:username
```

**Example:**
```bash
curl http://localhost:3000/api/profiles/torvalds
```

---

### 4. Delete a Profile
```
DELETE /api/profiles/:username
```

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/profiles/torvalds
```

---

## Insights Stored in Database

| Field | Description |
|---|---|
| `username` | GitHub username |
| `name` | Full name |
| `bio` | Profile bio |
| `public_repos` | Number of public repositories |
| `followers` | Follower count |
| `following` | Following count |
| `total_stars` | Total stars across all repos |
| `most_used_language` | Most frequently used programming language |
| `account_age_days` | Age of GitHub account in days |
| `location` | User location |
| `company` | Company name |
| `analyzed_at` | When the profile was first analyzed |
| `updated_at` | When the profile was last updated |

---

## Deployment

This API can be deployed on:
- **Railway** (recommended — free tier available)
- **Render**
- **Heroku**

For Railway deployment:
1. Push code to GitHub
2. Connect Railway to your GitHub repo
3. Add environment variables in Railway dashboard
4. Deploy!

---

## Project Structure
```
github-profile-analyzer/
├── app.js                  # Main entry point
├── package.json
├── .env.example
├── config/
│   ├── db.js               # MySQL connection
│   └── schema.sql          # Database schema
├── routes/
│   └── profiles.js         # API routes
├── controllers/
│   └── profileController.js # Business logic
└── services/
    └── githubService.js    # GitHub API integration
```

---

## Author
**Saurav Kumar Jha**  
Backend Developer
