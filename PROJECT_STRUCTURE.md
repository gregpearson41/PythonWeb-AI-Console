# TechLifeCorp AI Assistant - Project Structure

Complete file and folder organization for the application.

---

## Directory Tree

```
techlifecorp-ai-app/
│
├── backend/                      # Flask Backend Application
│   ├── app.py                   # Main Flask application
│   ├── requirements.txt         # Python dependencies
│   ├── .env.example            # Environment variables template
│   └── .env                    # Your environment variables (not in git)
│
├── frontend/                    # React Frontend Application
│   ├── public/
│   │   └── index.html          # HTML template
│   │
│   ├── src/
│   │   ├── App.js              # Main React component
│   │   ├── App.css             # Component styles
│   │   ├── index.js            # React entry point
│   │   └── index.css           # Global styles
│   │
│   ├── package.json            # Node dependencies
│   └── node_modules/           # Installed packages (not in git)
│
├── README.md                    # Main project documentation
├── SETUP_GUIDE.md              # Detailed installation guide
├── USER_MANUAL.md              # How to use the application
├── QUICKSTART.md               # Quick setup instructions
├── PROJECT_STRUCTURE.md        # This file
│
├── .gitignore                  # Git ignore rules
├── start.sh                    # Unix/Mac startup script
└── start.bat                   # Windows startup script
```

---

## File Descriptions

### Backend Files

#### `backend/app.py`
Main Flask application containing:
- API endpoints for chat operations
- OpenAI integration
- Session management
- Error handling

**Key Endpoints:**
- `/api/health` - Health check
- `/api/chat/initial` - Initial prompt submission
- `/api/chat/refine` - Refinement prompt submission
- `/api/chat/reset` - Reset conversation

#### `backend/requirements.txt`
Python package dependencies:
- Flask==3.0.0 (Web framework)
- flask-cors==4.0.0 (CORS support)
- openai==1.6.1 (OpenAI API client)
- python-dotenv==1.0.0 (Environment variables)

#### `backend/.env.example`
Template for environment variables. Copy to `.env` and configure:
```
OPENAI_API_KEY=your_openai_api_key_here
```

#### `backend/.env`
Your actual environment configuration. **NEVER commit this file!**

---

### Frontend Files

#### `frontend/public/index.html`
HTML template for the React application:
- Defines the root div
- Sets page metadata
- Configures viewport

#### `frontend/src/App.js`
Main React component with:
- Two-step conversation interface
- State management for prompts and responses
- Axios API calls to backend
- Session ID management
- Token tracking display

#### `frontend/src/App.css`
Styled with TechLifeCorp branding:
- Gradient purple theme (#667eea to #764ba2)
- Responsive design
- Step indicators
- Message bubbles
- Button styles

#### `frontend/src/index.js`
React application entry point:
- Renders App component
- Mounts to DOM

#### `frontend/src/index.css`
Global CSS reset and base styles

#### `frontend/package.json`
Node.js configuration with:
- Dependencies (React, Axios, UUID)
- Scripts (start, build, test)
- Proxy configuration for backend

---

### Documentation Files

#### `README.md`
Main project overview:
- Quick start instructions
- Technology stack
- API endpoints
- Features list
- Troubleshooting basics

#### `SETUP_GUIDE.md`
Comprehensive setup instructions:
- System requirements
- Backend setup (step-by-step)
- Frontend setup (step-by-step)
- Configuration options
- Detailed troubleshooting

#### `USER_MANUAL.md`
Complete user guide:
- Two-step process explanation
- Feature descriptions
- Best practices
- Examples
- FAQ

#### `QUICKSTART.md`
Fast setup for experienced developers:
- Prerequisites checklist
- Setup commands
- Running the app
- Quick troubleshooting

#### `PROJECT_STRUCTURE.md`
This file - complete project organization reference

---

### Utility Files

#### `.gitignore`
Git ignore rules for:
- Environment files (.env)
- Python cache (__pycache__)
- Node modules
- Virtual environments
- IDE files
- Build artifacts

#### `start.sh`
Unix/Mac startup script:
- Checks prerequisites
- Activates virtual environment
- Starts backend and frontend
- Handles cleanup on exit

#### `start.bat`
Windows startup script:
- Checks prerequisites
- Opens separate windows for each server
- Provides helpful status messages

---

## File Sizes (Approximate)

```
app.py              ~5 KB
requirements.txt    ~0.1 KB
.env.example        ~0.2 KB

index.html          ~0.5 KB
App.js              ~8 KB
App.css             ~6 KB
index.js            ~0.3 KB
index.css           ~0.3 KB
package.json        ~0.8 KB

README.md           ~6 KB
SETUP_GUIDE.md      ~14 KB
USER_MANUAL.md      ~18 KB
QUICKSTART.md       ~2 KB
PROJECT_STRUCTURE.md ~3 KB

.gitignore          ~0.5 KB
start.sh            ~1.5 KB
start.bat           ~1.5 KB
```

**Total Project Size:** ~68 KB (excluding dependencies)

**With Dependencies:**
- Backend (with venv): ~50-100 MB
- Frontend (with node_modules): ~200-300 MB

---

## Key Configuration Points

### Backend Configuration

**File:** `backend/.env`
```env
OPENAI_API_KEY=sk-...
```

**File:** `backend/app.py`
- Line ~44: OpenAI model selection
- Line ~45: Temperature setting
- Line ~46: Max tokens
- Line ~125: Server port (5000)

### Frontend Configuration

**File:** `frontend/package.json`
- Line ~21: Backend proxy URL
- Line ~14: Development port (default 3000)

**File:** `frontend/src/App.js`
- Line ~8: Session ID generation
- Lines ~18-28: API endpoint calls

---

## Development Workflow

### Making Changes

1. **Backend Changes:**
   - Edit `backend/app.py`
   - Flask auto-reloads in debug mode
   - Check Terminal 1 for errors

2. **Frontend Changes:**
   - Edit files in `frontend/src/`
   - React auto-reloads
   - Check Terminal 2 and browser console

3. **Style Changes:**
   - Edit `frontend/src/App.css`
   - Changes reflect immediately

### Version Control

**Files to Commit:**
- ✅ All `.py` files
- ✅ All `.js`, `.jsx`, `.css` files
- ✅ `.example` files
- ✅ Documentation (`.md` files)
- ✅ `requirements.txt`, `package.json`
- ✅ Scripts (`.sh`, `.bat`)

**Files to Never Commit:**
- ❌ `.env` (contains secrets)
- ❌ `venv/`, `node_modules/`
- ❌ `__pycache__/`, `.pytest_cache/`
- ❌ IDE files (`.vscode/`, `.idea/`)
- ❌ Build artifacts

---

## Customization Points

### Branding
- **File:** `frontend/src/App.css`
- **Lines:** 28-29 (gradient colors)
- **Colors:** #667eea, #764ba2 (TechLifeCorp purple)

### AI Behavior
- **File:** `backend/app.py`
- **Lines:** 44-46 (model, temperature, max_tokens)

### Port Numbers
- **Backend:** Line 125 in `app.py`
- **Frontend:** Proxy setting in `package.json`

### Session Management
- Currently in-memory (resets on server restart)
- For persistence, integrate Redis or database

---

## Dependencies Management

### Updating Backend Dependencies

```bash
cd backend
source venv/bin/activate
pip install --upgrade package-name
pip freeze > requirements.txt
```

### Updating Frontend Dependencies

```bash
cd frontend
npm update
npm audit fix  # Fix security issues
```

---

## Build and Deployment

### Development Mode (Current)
- Backend: Flask development server
- Frontend: React development server
- Hot reloading enabled
- Debug mode active

### Production Build (Future)

**Backend:**
```bash
# Use Gunicorn or uWSGI
gunicorn app:app
```

**Frontend:**
```bash
cd frontend
npm run build
# Serve the build/ folder
```

---

## Testing

### Manual Testing

1. Start both servers
2. Visit http://localhost:3000
3. Test each endpoint:
   - Submit initial prompt
   - Submit refinement
   - Reset conversation

### API Testing with curl

```bash
# Health check
curl http://localhost:5000/api/health

# Initial chat
curl -X POST http://localhost:5000/api/chat/initial \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Test prompt","session_id":"test"}'
```

---

**© 2026 TechLifeCorp. All rights reserved.**
