# TechLifeCorp AI Assistant - Setup Guide

Complete installation and configuration instructions for local development.

---

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Running the Application](#running-the-application)
5. [Configuration](#configuration)
6. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Required Software

- **Python**: Version 3.8 or higher
  - Check: `python --version` or `python3 --version`
  - Download: [python.org](https://www.python.org/downloads/)

- **Node.js**: Version 14 or higher
  - Check: `node --version`
  - Download: [nodejs.org](https://nodejs.org/)

- **npm**: Usually comes with Node.js
  - Check: `npm --version`

- **OpenAI API Key**: Required for AI functionality
  - Get yours: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### Operating System

- Windows 10/11
- macOS 10.15+
- Linux (Ubuntu 20.04+, or similar)

---

## Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd techlifecorp-ai-app/backend
```

### Step 2: Create Virtual Environment

**On macOS/Linux:**
```bash
python3 -m venv venv
```

**On Windows:**
```bash
python -m venv venv
```

### Step 3: Activate Virtual Environment

**On macOS/Linux:**
```bash
source venv/bin/activate
```

**On Windows (Command Prompt):**
```bash
venv\Scripts\activate
```

**On Windows (PowerShell):**
```bash
venv\Scripts\Activate.ps1
```

You should see `(venv)` in your terminal prompt.

### Step 4: Install Python Dependencies

```bash
pip install -r requirements.txt
```

This installs:
- Flask (web framework)
- flask-cors (cross-origin support)
- openai (OpenAI API client)
- python-dotenv (environment variables)

### Step 5: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file:
   ```bash
   # Use your preferred text editor
   nano .env
   # or
   vim .env
   # or open in your IDE
   ```

3. Add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. Save and close the file.

### Step 6: Verify Backend Installation

```bash
python app.py
```

You should see:
```
🚀 TechLifeCorp AI Assistant Backend Starting...
📡 Server running on http://localhost:5000
🔧 Environment: Development
 * Running on all addresses (0.0.0.0)
 * Running on http://127.0.0.1:5000
```

Press `Ctrl+C` to stop the server.

---

## Frontend Setup

### Step 1: Navigate to Frontend Directory

Open a **new terminal window** and navigate:

```bash
cd techlifecorp-ai-app/frontend
```

### Step 2: Install Node Dependencies

```bash
npm install
```

This will:
- Install React and React DOM
- Install Axios for API calls
- Install UUID for session management
- Download all necessary development tools

The installation may take a few minutes.

### Step 3: Verify Frontend Installation

```bash
npm start
```

This should:
- Start the development server
- Automatically open your browser to `http://localhost:3000`

If it doesn't open automatically, manually navigate to:
```
http://localhost:3000
```

Press `Ctrl+C` to stop the development server.

---

## Running the Application

### Starting Both Servers

You need **two terminal windows** running simultaneously:

#### Terminal 1: Backend Server

```bash
cd techlifecorp-ai-app/backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python app.py
```

Keep this running. You should see:
```
🚀 TechLifeCorp AI Assistant Backend Starting...
📡 Server running on http://localhost:5000
```

#### Terminal 2: Frontend Server

```bash
cd techlifecorp-ai-app/frontend
npm start
```

Keep this running. Your browser should open to:
```
http://localhost:3000
```

### Using the Application

1. Enter an initial prompt (e.g., "Explain machine learning in simple terms")
2. Click "Send Initial Prompt"
3. Review the AI's response
4. Enter a refinement prompt (e.g., "Can you provide an example?")
5. Click "Refine Response"
6. View the refined answer

---

## Configuration

### Backend Configuration

**File:** `backend/.env`

```env
# Required
OPENAI_API_KEY=sk-your-api-key-here

# Optional (defaults shown)
# FLASK_ENV=development
# FLASK_DEBUG=1
```

### Frontend Configuration

**File:** `frontend/package.json`

The proxy setting connects frontend to backend:
```json
"proxy": "http://localhost:5000"
```

Change this if your backend runs on a different port.

### OpenAI Model Configuration

**File:** `backend/app.py`

To change the AI model, edit these lines:

```python
response = openai.chat.completions.create(
    model="gpt-3.5-turbo",  # Change model here
    messages=[...],
    temperature=0.7,        # Adjust creativity (0.0-2.0)
    max_tokens=500          # Adjust response length
)
```

Available models:
- `gpt-3.5-turbo` (faster, cheaper)
- `gpt-4` (more capable, slower, more expensive)
- `gpt-4-turbo` (balance of speed and capability)

---

## Troubleshooting

### Backend Issues

**Problem:** "ModuleNotFoundError: No module named 'flask'"

**Solution:**
1. Ensure virtual environment is activated
2. Run: `pip install -r requirements.txt`

---

**Problem:** "WARNING: OPENAI_API_KEY not found"

**Solution:**
1. Create `.env` file from `.env.example`
2. Add your OpenAI API key
3. Restart the backend server

---

**Problem:** "Port 5000 is already in use"

**Solution:**
1. Find and stop the process using port 5000
2. Or change the port in `app.py`:
   ```python
   app.run(debug=True, host='0.0.0.0', port=5001)
   ```

---

### Frontend Issues

**Problem:** "npm: command not found"

**Solution:**
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal
3. Verify: `node --version`

---

**Problem:** "Port 3000 is already in use"

**Solution:**
- Press `Y` when prompted to use a different port
- Or stop the process using port 3000

---

**Problem:** Frontend can't connect to backend

**Solution:**
1. Verify backend is running on port 5000
2. Check `proxy` setting in `frontend/package.json`
3. Restart both servers

---

### API Issues

**Problem:** "OpenAI API error: Incorrect API key"

**Solution:**
1. Verify your API key at [platform.openai.com](https://platform.openai.com)
2. Update `.env` file with correct key
3. Restart backend server

---

**Problem:** "OpenAI API error: Rate limit exceeded"

**Solution:**
1. Wait a few minutes before trying again
2. Check your OpenAI usage at platform.openai.com
3. Consider upgrading your OpenAI plan

---

**Problem:** "OpenAI API error: Insufficient credits"

**Solution:**
1. Add credits to your OpenAI account
2. Check billing at [platform.openai.com/account/billing](https://platform.openai.com/account/billing)

---

## Development Tips

### Hot Reloading

- **Backend**: Automatically reloads on file changes (Flask debug mode)
- **Frontend**: Automatically reloads on file changes (React development server)

### Viewing Logs

- **Backend**: Check Terminal 1 for API requests and errors
- **Frontend**: Check Terminal 2 for build warnings
- **Browser**: Open Developer Console (F12) for JavaScript errors

### Testing API Endpoints

Use curl or Postman to test backend directly:

```bash
# Health check
curl http://localhost:5000/api/health

# Initial prompt
curl -X POST http://localhost:5000/api/chat/initial \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Hello, world!", "session_id":"test123"}'
```

---

## Next Steps

1. ✅ Complete this setup guide
2. 📖 Read the [USER_MANUAL.md](USER_MANUAL.md)
3. 🚀 Start building your AI-powered applications!

---

**Need Help?**

Visit www.TechLifeCorp.com for support and additional resources.

**© 2026 TechLifeCorp. All rights reserved.**
