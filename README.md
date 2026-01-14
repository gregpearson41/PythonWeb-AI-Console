# TechLifeCorp AI Assistant

A professional Flask + React web application for two-step AI conversations using the OpenAI API.

**© 2026 TechLifeCorp. All rights reserved.**  
**Part of the 2026 TechStack Product Suite**  
**www.TechLifeCorp.com**

---

## 🎯 Project Overview

This application demonstrates a two-step AI conversation flow:
1. **Initial Context Setting**: Send a prompt to establish the conversation context
2. **Refinement & Expansion**: Refine or expand on the AI's response with additional prompts

### Technology Stack

**Backend:**
- Python 3.8+
- Flask (Web Framework)
- OpenAI API (GPT-3.5-turbo)
- Flask-CORS (Cross-Origin Resource Sharing)

**Frontend:**
- React 18
- Axios (HTTP Client)
- Modern CSS with gradient design

---

## 📁 Project Structure

```
techlifecorp-ai-app/
├── backend/
│   ├── app.py              # Flask application with API endpoints
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
├── frontend/
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── App.js          # Main React component
│   │   ├── App.css         # Component styles
│   │   ├── index.js        # React entry point
│   │   └── index.css       # Global styles
│   └── package.json        # Node dependencies
├── README.md               # This file
├── SETUP_GUIDE.md          # Detailed setup instructions
└── USER_MANUAL.md          # User documentation
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- Node.js 14 or higher
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or extract the project**
   ```bash
   cd techlifecorp-ai-app
   ```

2. **Setup Backend**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   cp .env.example .env
   # Edit .env and add your OpenAI API key
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Run the Application**

   Terminal 1 (Backend):
   ```bash
   cd backend
   source venv/bin/activate
   python app.py
   ```

   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm start
   ```

5. **Access the Application**
   - Open your browser to: `http://localhost:3000`

---

## 🔧 API Endpoints

### Backend (Port 5000)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/chat/initial` | POST | Send initial prompt |
| `/api/chat/refine` | POST | Refine/expand response |
| `/api/chat/reset` | POST | Reset conversation |

---

## 🎨 Features

- **Two-Step Conversation Flow**: Structured AI interaction
- **Session Management**: Maintains conversation context
- **Token Tracking**: Monitor OpenAI token usage
- **Responsive Design**: Works on desktop and mobile
- **TechLifeCorp Branding**: Professional styling and layout
- **Error Handling**: Comprehensive error messages
- **Local Development**: Easy setup for local testing

---

## 📚 Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed installation and configuration
- [USER_MANUAL.md](USER_MANUAL.md) - How to use the application

---

## 🔐 Security Notes

- Never commit your `.env` file with API keys
- Keep your OpenAI API key secure
- The `.env.example` file is safe to commit
- In production, use environment variables or secret management

---

## 🐛 Troubleshooting

**Backend won't start:**
- Verify Python version: `python --version`
- Check virtual environment is activated
- Ensure all dependencies installed: `pip install -r requirements.txt`

**Frontend won't start:**
- Verify Node.js version: `node --version`
- Delete `node_modules` and run `npm install` again
- Check port 3000 is available

**API errors:**
- Verify OpenAI API key is correct in `.env`
- Check your OpenAI account has credits
- Review backend terminal for error messages

---

## 📞 Support

For issues or questions about this TechLifeCorp product:
- Visit: www.TechLifeCorp.com
- Check the USER_MANUAL.md for common questions

---

## 📄 License

Copyright © 2026 TechLifeCorp. All rights reserved.

This software is part of the TechLifeCorp 2026 TechStack Product Suite.

---

**Built with ❤️ by TechLifeCorp**
