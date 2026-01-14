# Quick Start Guide

Get TechLifeCorp AI Assistant running in 5 minutes!

---

## Prerequisites

Before you begin, ensure you have:
- ✅ Python 3.8+ installed
- ✅ Node.js 14+ installed
- ✅ OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

---

## Setup (First Time Only)

### 1. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

**Important:** Edit `backend/.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

---

## Running the Application

### Option A: Using Startup Scripts (Easiest)

**On macOS/Linux:**
```bash
chmod +x start.sh
./start.sh
```

**On Windows:**
```bash
start.bat
```

### Option B: Manual Start (Two Terminals)

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python app.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

---

## Access the Application

Open your browser to:
```
http://localhost:3000
```

---

## Using the App

1. **Step 1**: Enter your initial prompt
   - Example: "Explain machine learning simply"
   
2. **Step 2**: Refine the response
   - Example: "Can you give an example?"

3. **Reset**: Click "Start New Conversation" to begin again

---

## Stopping the Application

- **Startup Scripts**: Press `Ctrl+C` in the terminal
- **Manual**: Press `Ctrl+C` in both terminal windows

---

## Troubleshooting

**Backend won't start:**
- Check if `.env` file exists with valid API key
- Verify virtual environment is activated
- Ensure port 5000 is available

**Frontend won't start:**
- Delete `node_modules` and run `npm install` again
- Ensure port 3000 is available
- Check Node.js version: `node --version`

**Can't connect to OpenAI:**
- Verify API key is correct
- Check OpenAI account has credits
- Review backend terminal for error messages

---

## Next Steps

- 📖 Read the [USER_MANUAL.md](USER_MANUAL.md) for detailed usage
- 🔧 Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for advanced configuration
- 🚀 Start building AI-powered conversations!

---

**© 2026 TechLifeCorp**  
www.TechLifeCorp.com
