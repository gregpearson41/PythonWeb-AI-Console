"""
TechLifeCorp AI Assistant Backend
Flask server with OpenAI API integration
Copyright © 2026 TechLifeCorp. All rights reserved.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import openai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Configure OpenAI
openai.api_key = os.getenv('OPENAI_API_KEY')

# Store conversation history (in production, use a database)
conversations = {}


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'TechLifeCorp AI Assistant',
        'version': '1.0.0'
    })


@app.route('/api/chat/initial', methods=['POST'])
def initial_chat():
    """
    First API call - Send initial prompt to set context
    Returns: Initial AI response
    """
    try:
        data = request.json
        user_prompt = data.get('prompt', '')
        session_id = data.get('session_id', 'default')
        
        if not user_prompt:
            return jsonify({'error': 'Prompt is required'}), 400
        
        # Make first OpenAI API call
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful AI assistant."},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.7,
            max_tokens=500
        )
        
        assistant_message = response.choices[0].message.content
        
        # Store conversation history
        conversations[session_id] = [
            {"role": "system", "content": "You are a helpful AI assistant."},
            {"role": "user", "content": user_prompt},
            {"role": "assistant", "content": assistant_message}
        ]
        
        return jsonify({
            'success': True,
            'response': assistant_message,
            'session_id': session_id,
            'tokens_used': response.usage.total_tokens
        })
        
    except openai.OpenAIError as e:
        return jsonify({'error': f'OpenAI API error: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500


@app.route('/api/chat/refine', methods=['POST'])
def refine_chat():
    """
    Second API call - Refine or add to the previous response
    Returns: Refined AI response based on conversation history
    """
    try:
        data = request.json
        refinement_prompt = data.get('prompt', '')
        session_id = data.get('session_id', 'default')
        
        if not refinement_prompt:
            return jsonify({'error': 'Refinement prompt is required'}), 400
        
        # Get conversation history
        if session_id not in conversations:
            return jsonify({'error': 'Session not found. Please start with initial chat.'}), 404
        
        # Add refinement prompt to history
        conversations[session_id].append({
            "role": "user",
            "content": refinement_prompt
        })
        
        # Make second OpenAI API call with full conversation context
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=conversations[session_id],
            temperature=0.7,
            max_tokens=500
        )
        
        assistant_message = response.choices[0].message.content
        
        # Update conversation history
        conversations[session_id].append({
            "role": "assistant",
            "content": assistant_message
        })
        
        return jsonify({
            'success': True,
            'response': assistant_message,
            'session_id': session_id,
            'tokens_used': response.usage.total_tokens
        })
        
    except openai.OpenAIError as e:
        return jsonify({'error': f'OpenAI API error: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500


@app.route('/api/chat/reset', methods=['POST'])
def reset_chat():
    """Reset conversation history for a session"""
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        
        if session_id in conversations:
            del conversations[session_id]
        
        return jsonify({
            'success': True,
            'message': 'Conversation reset successfully'
        })
        
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500


if __name__ == '__main__':
    # Check if OpenAI API key is set
    if not os.getenv('OPENAI_API_KEY'):
        print("WARNING: OPENAI_API_KEY not found in environment variables!")
        print("Please create a .env file with your OpenAI API key.")
    
    print("🚀 TechLifeCorp AI Assistant Backend Starting...")
    print("📡 Server running on http://localhost:5000")
    print("🔧 Environment: Development")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
