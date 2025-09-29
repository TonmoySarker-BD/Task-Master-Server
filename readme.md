# 📝 TaskMaster Pro Backend  
AI-Powered Task Prioritization API built with **Express.js** and **OpenAI GPT**.

---

## 🚀 Features
- REST API built with **Express.js**
- **CORS enabled** for cross-origin requests
- Uses **OpenAI API** (`gpt-4o-mini`) to prioritize tasks
- Returns **structured JSON output** with:
  - `task`
  - `priority` (High | Medium | Low)
  - `category` (Work | Home | Personal)

---

## 📦 Tech Stack
- Node.js
- Express.js
- OpenAI GPT API
- dotenv
- CORS

---

## ⚙️ Installation & Setup

### 1. Clone the repo
```bash
git clone https://github.com/TonmoySarker-BD/Task-Master-Server.git
cd Task-Master-Server
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create a `.env` file
Add your OpenAI API key:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 4. Start the server
```bash
npm start
```

Server will run at:
```
http://localhost:3000
```

---

## 📡 API Endpoints

### Health Check
```http
GET /
```
**Response:**
```text
Server is Running...
```

---

### Prioritize Tasks
```http
POST /prioritize
```

#### Request Body
```json
{
  "tasks": [
    "Finish project report",
    "Buy groceries",
    "Book doctor appointment"
  ]
}
```

#### Response
```json
{
  "prioritized": [
    {
      "task": "Finish project report",
      "priority": "High",
      "category": "Work"
    },
    {
      "task": "Book doctor appointment",
      "priority": "Medium",
      "category": "Personal"
    },
    {
      "task": "Buy groceries",
      "priority": "Low",
      "category": "Home"
    }
  ]
}
```

---

## 🛠 Error Handling
- `400` → Invalid or empty tasks array  
- `502` → AI service error (OpenAI issue)  
- `500` → Internal server error  

---

## 📜 Scripts
```bash
npm start   # Start server
npm run dev # Start with nodemon (if configured)
```

---

## 🤝 Contributing
Pull requests are welcome! For major changes, open an issue first to discuss what you’d like to change.

---

## 📄 License
MIT License © 2025 Tonmoy Sarker
