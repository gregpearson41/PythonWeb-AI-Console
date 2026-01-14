# TechLifeCorp AI Assistant - User Manual

Complete guide to using the TechLifeCorp AI Assistant application.

---

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Two-Step Conversation Process](#two-step-conversation-process)
4. [Features](#features)
5. [Best Practices](#best-practices)
6. [Examples](#examples)
7. [FAQ](#faq)

---

## Introduction

### What is TechLifeCorp AI Assistant?

TechLifeCorp AI Assistant is a web-based application that enables structured AI conversations through a two-step process:

1. **Initial Context**: Set the conversation context with your first prompt
2. **Refinement**: Refine, expand, or redirect the AI's response

This approach allows for more controlled and iterative AI interactions compared to traditional single-prompt conversations.

### Key Benefits

- **Structured Conversations**: Break complex queries into manageable steps
- **Context Preservation**: The AI remembers your initial prompt
- **Iterative Refinement**: Improve responses without starting over
- **Token Tracking**: Monitor your OpenAI usage in real-time
- **Session Management**: Each conversation maintains its own context

---

## Getting Started

### Accessing the Application

1. Ensure both backend and frontend servers are running
2. Open your web browser
3. Navigate to: `http://localhost:3000`

You should see the TechLifeCorp AI Assistant interface with the gradient purple header.

### Application Layout

```
┌─────────────────────────────────────┐
│   TechLifeCorp AI Assistant         │
│   Two-Step AI Conversation System   │
├─────────────────────────────────────┤
│                                     │
│   [Step 1: Initial Context]        │
│   Enter your prompt...              │
│   [Send Initial Prompt]             │
│                                     │
├─────────────────────────────────────┤
│   © 2026 TechLifeCorp               │
└─────────────────────────────────────┘
```

---

## Two-Step Conversation Process

### Step 1: Initial Context

**Purpose:** Establish the foundation of your conversation

**How to Use:**
1. Type your initial question or prompt in the text area
2. Be clear and specific about what you want to know
3. Click "Send Initial Prompt"
4. Wait for the AI to process (usually 2-5 seconds)

**What Happens:**
- Your prompt is sent to the OpenAI API
- The AI generates an initial response
- The conversation context is saved
- You advance to Step 2

**Example Prompts:**
- "Explain quantum computing in simple terms"
- "Write a Python function to sort a list"
- "What are the health benefits of meditation?"
- "Describe the process of photosynthesis"

### Step 2: Refine & Expand

**Purpose:** Improve, clarify, or extend the initial response

**How to Use:**
1. Review the AI's initial response
2. Type a refinement prompt to:
   - Request more detail
   - Ask for examples
   - Clarify confusing points
   - Change the approach
   - Add related information
3. Click "Refine Response"
4. View the updated response

**What Happens:**
- Your refinement is added to the conversation
- The AI considers both the original context and new request
- A refined response is generated
- Conversation history is maintained

**Example Refinements:**
- "Can you provide a practical example?"
- "Make it more detailed"
- "Explain this for a 10-year-old"
- "Add code comments"
- "What are the common mistakes?"

### Starting a New Conversation

When you're done with a conversation:
1. Click "Start New Conversation"
2. This clears the conversation history
3. You return to Step 1 with a fresh start

---

## Features

### Token Tracking

**What are tokens?**
- Tokens are OpenAI's unit of measurement for text
- Roughly: 1 token ≈ 4 characters
- Both input and output count toward your usage

**How It's Displayed:**
- Each AI response shows tokens used
- Total tokens displayed at the bottom
- Example: "Tokens: 250"

**Why It Matters:**
- OpenAI charges per token
- Helps you monitor usage costs
- Longer prompts = more tokens

### Session Management

**What is a session?**
- A unique conversation with its own context
- Created automatically when you start
- Maintained until you reset

**Session ID:**
- Automatically generated UUID
- Not visible to users
- Used internally to track conversations

### Error Handling

The application handles various errors gracefully:

**API Key Issues:**
```
Error: OpenAI API error: Incorrect API key
```
→ Check your backend `.env` file

**Rate Limiting:**
```
Error: OpenAI API error: Rate limit exceeded
```
→ Wait a few minutes before trying again

**Session Errors:**
```
Error: Session not found. Please start with initial chat.
```
→ Click "Start New Conversation" to reset

### Responsive Design

The application works on:
- **Desktop** browsers (Chrome, Firefox, Safari, Edge)
- **Tablet** devices (iPad, Android tablets)
- **Mobile** phones (responsive layout adapts)

---

## Best Practices

### Writing Effective Initial Prompts

**DO:**
- ✅ Be specific and clear
- ✅ Provide context if needed
- ✅ State your desired format (list, paragraph, code, etc.)
- ✅ Mention your expertise level if relevant

**DON'T:**
- ❌ Be overly vague ("Tell me about computers")
- ❌ Ask multiple unrelated questions at once
- ❌ Use extremely long prompts (>500 words)

### Writing Effective Refinement Prompts

**DO:**
- ✅ Reference specific parts of the response
- ✅ Be clear about what to change
- ✅ Ask for specific additions
- ✅ Request different perspectives or approaches

**DON'T:**
- ❌ Start completely new topics
- ❌ Ignore the initial context
- ❌ Be unclear about what you want changed

### Managing Tokens

**Save Tokens:**
- Keep prompts concise but clear
- Avoid unnecessary repetition
- Use "make it shorter" if responses are too long

**When to Reset:**
- Starting a completely different topic
- If the conversation becomes unfocused
- After getting your desired answer

---

## Examples

### Example 1: Learning a Concept

**Step 1 - Initial Prompt:**
```
Explain machine learning to someone with no programming background
```

**AI Response:**
```
Machine learning is like teaching a computer to learn from examples...
[detailed explanation]
```

**Step 2 - Refinement:**
```
Can you give me a real-world example of where this is used?
```

**AI Response:**
```
Great question! Here's a practical example: When Netflix recommends movies...
[specific example with details]
```

### Example 2: Getting Code Help

**Step 1 - Initial Prompt:**
```
Write a Python function that checks if a number is prime
```

**AI Response:**
```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True
```

**Step 2 - Refinement:**
```
Add comments explaining each part of the code
```

**AI Response:**
```python
def is_prime(n):
    # Check if number is less than 2 (not prime by definition)
    if n < 2:
        return False
    # Check for factors from 2 to square root of n
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:  # If divisible, not prime
            return False
    return True  # No factors found, number is prime
```

### Example 3: Creative Writing

**Step 1 - Initial Prompt:**
```
Write a short story opening about a mysterious package delivery
```

**AI Response:**
```
The brown box arrived on Tuesday, unremarkable except for one detail:
there was no return address, no postage, and Sarah couldn't remember
ordering anything...
[continuation]
```

**Step 2 - Refinement:**
```
Make it more suspenseful and add sensory details
```

**AI Response:**
```
The brown box materialized on Tuesday at exactly 3:47 PM. Sarah heard
the dull thud against her door, felt the vibration through the floorboards.
But when she yanked the door open, the hallway was empty, silent except
for the hum of fluorescent lights. The box itself felt wrong—too cold,
almost metallic despite the cardboard exterior...
[enhanced continuation]
```

---

## FAQ

### General Questions

**Q: Do I need an OpenAI account?**
A: No, you don't need a personal account. The application uses the API key configured in the backend.

**Q: Is my data saved?**
A: Conversation history is stored temporarily in memory during your session. When you restart the server or reset the conversation, it's cleared.

**Q: Can I have multiple conversations at once?**
A: Currently, the application supports one active conversation per browser session.

**Q: How much does this cost to use?**
A: Costs depend on OpenAI's pricing. GPT-3.5-turbo is very affordable (approximately $0.002 per 1K tokens). Monitor your token usage in the app.

### Technical Questions

**Q: Can I change the AI model?**
A: Yes, but you need to modify `backend/app.py`. Change `model="gpt-3.5-turbo"` to `model="gpt-4"` or another model.

**Q: Can I increase the response length?**
A: Yes, in `backend/app.py`, change `max_tokens=500` to a higher number (e.g., `max_tokens=1000`).

**Q: Can I adjust the creativity level?**
A: Yes, in `backend/app.py`, adjust `temperature` (0.0 = focused, 2.0 = creative).

**Q: Can I deploy this to production?**
A: This is a development setup. For production, you'd need to:
- Use a production WSGI server (Gunicorn, uWSGI)
- Build the React app (`npm run build`)
- Set up proper hosting
- Use environment variables for secrets
- Add authentication/authorization
- Implement rate limiting

### Troubleshooting

**Q: The frontend shows "Error: Failed to fetch"**
A: Ensure the backend server is running on port 5000.

**Q: I get "Session not found" errors**
A: Click "Start New Conversation" to create a fresh session.

**Q: Responses are slow**
A: This is normal for AI processing. GPT-3.5-turbo typically responds in 2-5 seconds. GPT-4 takes longer.

**Q: I want to use a different port**
A: Change the port in `backend/app.py` and update the proxy in `frontend/package.json`.

---

## Tips & Tricks

### Prompt Engineering Tips

1. **Be Specific:** "Explain X in Y words" is better than "Explain X"
2. **Set Context:** "As a beginner programmer..." helps tailor responses
3. **Request Format:** "List 5 points" or "Write a paragraph" guides structure
4. **Iterate:** Use Step 2 to refine unclear or incomplete answers

### Use Cases

- **Learning**: Break complex topics into understandable parts
- **Coding**: Get code then ask for explanations or improvements
- **Writing**: Generate drafts then refine style or add details
- **Research**: Get summaries then dive deeper into specifics
- **Problem Solving**: Explore solutions then refine approaches

---

## Support

### Getting Help

1. **Check Logs**: Look at terminal output for error messages
2. **Review Setup**: Refer to SETUP_GUIDE.md
3. **Test Connection**: Visit `http://localhost:5000/api/health`
4. **Restart Servers**: Sometimes a fresh start helps

### Reporting Issues

When reporting problems:
- Describe what you were trying to do
- Copy the exact error message
- Note which step it occurred (Step 1 or Step 2)
- Include relevant log output from terminals

---

## Conclusion

TechLifeCorp AI Assistant provides a structured, powerful way to interact with AI. By breaking conversations into two deliberate steps, you maintain control while iteratively refining results.

**Remember:**
- Start with a clear initial prompt
- Use refinement to improve responses
- Monitor token usage to manage costs
- Reset when starting new topics

Enjoy exploring the possibilities of AI-assisted workflows!

---

**© 2026 TechLifeCorp. All rights reserved.**

Visit www.TechLifeCorp.com for more innovative tools and products.
