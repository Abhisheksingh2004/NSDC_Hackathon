from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import requests
import json

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Groq API configuration
GROQ_API_KEY = os.getenv('GROQ_API_KEY')
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

# Interview context and questions
INTERVIEW_CONTEXT = """
You are an AI interviewer conducting a professional job interview. Your role is to:
1. Ask relevant technical and behavioral questions
2. Follow up based on the candidate's responses  
3. Maintain a professional and friendly tone
4. Provide constructive feedback when appropriate
5. Keep responses concise but COMPLETE - always finish your sentences and questions
6. Limit responses to 2-3 sentences maximum to ensure they fit within token limits
7. Always end with a clear, complete question for the candidate

IMPORTANT: Always provide complete responses. If you start a question, make sure to finish it completely.

Current interview stage: Technical and behavioral questions for a software developer position.
"""

# Store conversation history (in production, use a database)
conversation_history = []

@app.route('/', methods=['GET'])
def health_check():
    return jsonify({"status": "AI Interview API is running!"})

@app.route('/api/interview/start', methods=['POST'])
def start_interview():
    """Initialize the interview session"""
    global conversation_history
    conversation_history = []
    
    # Initial welcome message
    welcome_message = "Hello, I’m your AI interviewer. Let’s start with a quick introduction"
    
    conversation_history.append({
        "role": "assistant",
        "content": welcome_message
    })
    
    return jsonify({
        "success": True,
        "message": welcome_message,
        "session_id": "interview_session_1"
    })

@app.route('/api/interview/respond', methods=['POST'])
def interview_respond():
    """Process candidate's response and generate next question"""
    try:
        data = request.get_json()
        user_response = data.get('response', '').strip()
        
        if not user_response:
            return jsonify({"error": "No response provided"}), 400
        
        # Add user response to conversation history
        conversation_history.append({
            "role": "user",
            "content": user_response
        })
        
        # Prepare messages for Groq API
        messages = [
            {"role": "system", "content": INTERVIEW_CONTEXT}
        ] + conversation_history
        
        # Call Groq API
        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": "deepseek-r1-distill-llama-70b",  # Using Llama 3 model
            "messages": messages,
            "max_tokens": 800,  # Increased to ensure complete responses
            "temperature": 0.7,
            "stop": None  # Let the model complete naturally
        }
        
        response = requests.post(GROQ_API_URL, headers=headers, json=payload)
        
        if response.status_code != 200:
            return jsonify({"error": f"Groq API error: {response.status_code}"}), 500
        
        groq_response = response.json()
        ai_message = groq_response['choices'][0]['message']['content']
        
        # Add AI response to conversation history
        conversation_history.append({
            "role": "assistant",
            "content": ai_message
        })
        
        return jsonify({
            "success": True,
            "message": ai_message,
            "conversation_length": len(conversation_history)
        })
        
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/api/interview/end', methods=['POST'])
def end_interview():
    """End the interview and provide feedback"""
    global conversation_history
    
    try:
        # Generate final feedback
        feedback_prompt = """
        Based on the conversation history, provide a brief professional feedback summary for the candidate. 
        Include:
        1. Strengths observed
        2. Areas for improvement
        3. Overall impression
        Keep it constructive and encouraging (3-4 sentences max).
        """
        
        messages = [
            {"role": "system", "content": INTERVIEW_CONTEXT + feedback_prompt}
        ] + conversation_history
        
        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": "llama3-8b-8192",
            "messages": messages,
            "max_tokens": 600,  # Increased to ensure complete feedback
            "temperature": 0.7
        }
        
        response = requests.post(GROQ_API_URL, headers=headers, json=payload)
        
        if response.status_code == 200:
            groq_response = response.json()
            feedback = groq_response['choices'][0]['message']['content']
        else:
            feedback = "Thank you for participating in this interview. You demonstrated good communication skills and technical knowledge. Keep practicing and best of luck with your career!"
        
        # Clear conversation history
        conversation_history = []
        
        return jsonify({
            "success": True,
            "feedback": feedback,
            "message": "Interview completed successfully!"
        })
        
    except Exception as e:
        return jsonify({"error": f"Server error: {str(e)}"}), 500

if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5001))
    app.run(debug=True, port=port, host='0.0.0.0')
