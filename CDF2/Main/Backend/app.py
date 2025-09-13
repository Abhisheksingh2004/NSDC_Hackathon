import os
from flask import Flask, request, jsonify, send_file, g
from flask_cors import CORS
from dotenv import load_dotenv
import json
import tempfile
from datetime import datetime
import logging
from functools import wraps

# Load environment variables
load_dotenv()

# Import our custom modules
try:
    from services.file_parser import FileParser
    from services.gemini_service import GeminiService
    from services.pdf_generator import PDFGenerator
    from services.firebase_service import FirebaseService
except ImportError as e:
    print(f"Import error: {e}")
    print("Some services may not be available. Please install required packages.")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
CORS(app, origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"])  # Add your frontend URLs

# Initialize services with error handling
try:
    file_parser = FileParser()
    logger.info("File parser initialized")
except Exception as e:
    logger.error(f"Failed to initialize file parser: {e}")
    file_parser = None

try:
    gemini_service = GeminiService()
    logger.info("Gemini service initialized")
except Exception as e:
    logger.error(f"Failed to initialize Gemini service: {e}")
    gemini_service = None

try:
    pdf_generator = PDFGenerator()
    logger.info("PDF generator initialized")
except Exception as e:
    logger.error(f"Failed to initialize PDF generator: {e}")
    pdf_generator = None

try:
    firebase_service = FirebaseService()
    logger.info("Firebase service initialized")
except Exception as e:
    logger.error(f"Failed to initialize Firebase service: {e}")
    firebase_service = None

def require_auth(f):
    """Decorator to require Firebase authentication"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not firebase_service:
            return jsonify({'success': False, 'message': 'Firebase service not available'}), 500
            
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'success': False, 'message': 'No authorization token provided'}), 401
        
        token = auth_header.split(' ')[1]
        user_info = firebase_service.verify_user_token(token)
        
        if not user_info:
            return jsonify({'success': False, 'message': 'Invalid token'}), 401
        
        # Store user info in Flask's g object
        g.user = user_info
        return f(*args, **kwargs)
    
    return decorated_function

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    services_status = {
        'gemini': gemini_service is not None and gemini_service.is_available() if gemini_service else False,
        'firebase': firebase_service is not None,
        'pdf_generator': pdf_generator is not None,
        'file_parser': file_parser is not None
    }
    
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'services': services_status
    })

@app.route('/api/process_resume', methods=['POST'])
def process_resume():
    """
    Process resume from either file upload or form data
    Returns structured JSON format
    """
    try:
        request_type = request.form.get('type', 'form')
        
        if request_type == 'upload':
            # Handle file upload
            if 'file' not in request.files:
                return jsonify({
                    'success': False,
                    'message': 'No file uploaded'
                }), 400
            
            file = request.files['file']
            if file.filename == '':
                return jsonify({
                    'success': False,
                    'message': 'No file selected'
                }), 400
            
            # Parse the uploaded file
            if not file_parser:
                return jsonify({
                    'success': False,
                    'message': 'File parser service not available'
                }), 500
                
            try:
                parsed_text = file_parser.parse_file(file)
                logger.info(f"Successfully parsed file: {file.filename}")
            except Exception as e:
                logger.error(f"File parsing error: {str(e)}")
                return jsonify({
                    'success': False,
                    'message': f'Failed to parse file: {str(e)}'
                }), 400

            # Process with Gemini AI
            if not gemini_service:
                # Return basic structure if Gemini not available
                structured_data = {
                    'contactInfo': {'fullName': '', 'email': '', 'phone': '', 'location': ''},
                    'summary': '',
                    'experience': [],
                    'education': [],
                    'skills': [],
                    'projects': [],
                    'certifications': [],
                    'achievements': [],
                    'rawText': parsed_text
                }
                logger.warning("Gemini service not available, returning basic structure")
            else:
                try:
                    structured_data = gemini_service.extract_resume_data(parsed_text)
                    logger.info("Successfully processed resume with Gemini AI")
                except Exception as e:
                    logger.error(f"Gemini processing error: {str(e)}")
                    # Return basic structure as fallback
                    structured_data = {
                        'contactInfo': {'fullName': '', 'email': '', 'phone': '', 'location': ''},
                        'summary': '',
                        'experience': [],
                        'education': [],
                        'skills': [],
                        'projects': [],
                        'certifications': [],
                        'achievements': [],
                        'rawText': parsed_text,
                        'error': f'AI processing failed: {str(e)}'
                    }
        
        else:
            # Handle form data
            try:
                form_data = json.loads(request.form.get('data', '{}'))
                
                # Process with Gemini AI to clean and structure
                if not gemini_service:
                    structured_data = form_data
                    logger.warning("Gemini service not available, returning form data as-is")
                else:
                    try:
                        structured_data = gemini_service.enhance_resume_data(form_data)
                        logger.info("Successfully processed form data with Gemini AI")
                    except Exception as e:
                        logger.error(f"Gemini processing error: {str(e)}")
                        structured_data = form_data
                        structured_data['warning'] = f'AI enhancement failed: {str(e)}'
            except Exception as e:
                logger.error(f"Form processing error: {str(e)}")
                return jsonify({
                    'success': False,
                    'message': f'Failed to process form data: {str(e)}'
                }), 500
        
        return jsonify({
            'success': True,
            'data': structured_data,
            'message': 'Resume processed successfully'
        })
    
    except Exception as e:
        logger.error(f"Unexpected error in process_resume: {str(e)}")
        return jsonify({
            'success': False,
            'message': 'An unexpected error occurred'
        }), 500

@app.route('/api/enhance_resume', methods=['POST'])
def enhance_resume():
    """
    Enhance existing resume data using Gemini AI
    """
    try:
        data = request.get_json()
        resume_data = data.get('resumeData', {})
        section = data.get('section', 'all')
        
        if not resume_data:
            return jsonify({
                'success': False,
                'message': 'No resume data provided'
            }), 400
        
        # Enhance with Gemini AI
        if not gemini_service:
            return jsonify({
                'success': False,
                'message': 'AI enhancement service not available'
            }), 503
            
        try:
            enhanced_data = gemini_service.enhance_resume_data(resume_data, section)
        except Exception as e:
            logger.error(f"Gemini enhancement error: {str(e)}")
            return jsonify({
                'success': False,
                'message': f'AI enhancement failed: {str(e)}'
            }), 500
        
        return jsonify({
            'success': True,
            'data': enhanced_data,
            'message': 'Resume enhanced successfully'
        })
    
    except Exception as e:
        logger.error(f"Enhancement error: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Failed to enhance resume: {str(e)}'
        }), 500

@app.route('/api/optimize_resume', methods=['POST'])
def optimize_resume():
    """
    Optimize resume for a specific job description
    """
    try:
        data = request.get_json()
        resume_data = data.get('resumeData', {})
        job_description = data.get('jobDescription', '')
        
        if not resume_data or not job_description:
            return jsonify({
                'success': False,
                'message': 'Resume data and job description are required'
            }), 400
        
        if not gemini_service or not gemini_service.is_available():
            return jsonify({
                'success': False,
                'message': 'AI optimization service is not available'
            }), 503
        
        # Optimize with Gemini AI
        optimized_data = gemini_service.optimize_for_job(resume_data, job_description)
        
        return jsonify({
            'success': True,
            'data': optimized_data,
            'message': 'Resume optimized for job successfully'
        })
    
    except Exception as e:
        logger.error(f"Optimization error: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Failed to optimize resume: {str(e)}'
        }), 500

@app.route('/api/generate_cover_letter', methods=['POST'])
def generate_cover_letter():
    """
    Generate a cover letter based on resume and job description
    """
    try:
        data = request.get_json()
        resume_data = data.get('resumeData', {})
        job_description = data.get('jobDescription', '')
        company_name = data.get('companyName', '')
        position = data.get('position', '')
        
        if not all([resume_data, job_description, company_name]):
            return jsonify({
                'success': False,
                'message': 'Resume data, job description, and company name are required'
            }), 400
        
        if not gemini_service or not gemini_service.is_available():
            return jsonify({
                'success': False,
                'message': 'AI cover letter generation service is not available'
            }), 503
        
        # Generate cover letter with Gemini AI
        cover_letter = gemini_service.generate_cover_letter(
            resume_data, job_description, company_name, position
        )
        
        return jsonify({
            'success': True,
            'data': {'coverLetter': cover_letter},
            'message': 'Cover letter generated successfully'
        })
    
    except Exception as e:
        logger.error(f"Cover letter generation error: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Failed to generate cover letter: {str(e)}'
        }), 500

@app.route('/api/export_pdf', methods=['POST'])
def export_pdf():
    """
    Export resume as PDF
    """
    try:
        data = request.get_json()
        resume_data = data.get('resumeData', {})
        template_id = data.get('templateId', 'template1')
        
        if not resume_data:
            return jsonify({
                'success': False,
                'message': 'Resume data is required'
            }), 400
        
        if not pdf_generator:
            return jsonify({
                'success': False,
                'message': 'PDF generation service is not available'
            }), 503
        
        # Generate PDF
        pdf_buffer = pdf_generator.generate_pdf(resume_data, template_id)
        
        # Create temporary file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf') as tmp_file:
            tmp_file.write(pdf_buffer.getvalue())
            tmp_file_path = tmp_file.name
        
        # Return PDF file
        return send_file(
            tmp_file_path,
            as_attachment=True,
            download_name=f"resume_{template_id}.pdf",
            mimetype='application/pdf'
        )
    
    except Exception as e:
        logger.error(f"PDF export error: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Failed to export PDF: {str(e)}'
        }), 500

@app.route('/api/save_resume', methods=['POST'])
def save_resume():
    """
    Save resume to Firebase Firestore
    """
    try:
        data = request.get_json()
        resume_data = data.get('resumeData', {})
        user_id = data.get('userId', '')
        
        if not resume_data or not user_id:
            return jsonify({
                'success': False,
                'message': 'Resume data and user ID are required'
            }), 400
        
        if not firebase_service:
            return jsonify({
                'success': False,
                'message': 'Database service is not available'
            }), 503
        
        # Save to Firebase
        doc_id = firebase_service.save_resume(user_id, resume_data)
        
        return jsonify({
            'success': True,
            'data': {'resumeId': doc_id},
            'message': 'Resume saved successfully'
        })
    
    except Exception as e:
        logger.error(f"Save resume error: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Failed to save resume: {str(e)}'
        }), 500

@app.route('/api/resumes/<user_id>', methods=['GET'])
def get_user_resumes(user_id):
    """
    Get all resumes for a user
    """
    try:
        if not firebase_service:
            return jsonify({
                'success': False,
                'message': 'Database service is not available'
            }), 503
        
        resumes = firebase_service.get_user_resumes(user_id)
        
        return jsonify({
            'success': True,
            'data': resumes,
            'message': 'Resumes retrieved successfully'
        })
    
    except Exception as e:
        logger.error(f"Get resumes error: {str(e)}")
        return jsonify({
            'success': False,
            'message': f'Failed to retrieve resumes: {str(e)}'
        }), 500

def format_form_data_as_text(form_data):
    """Convert form data to text format for AI processing"""
    text_parts = []
    
    # Contact information
    contact = form_data.get('contact', {})
    if contact.get('name'):
        text_parts.append(f"Name: {contact['name']}")
    if contact.get('email'):
        text_parts.append(f"Email: {contact['email']}")
    if contact.get('phone'):
        text_parts.append(f"Phone: {contact['phone']}")
    
    # Summary
    if form_data.get('summary'):
        text_parts.append(f"\\nSummary:\\n{form_data['summary']}")
    
    # Experience
    experience = form_data.get('experience', [])
    if experience:
        text_parts.append("\\nExperience:")
        for exp in experience:
            text_parts.append(f"- {exp.get('title', '')} at {exp.get('company', '')}")
            if exp.get('description'):
                text_parts.append(f"  {exp['description']}")
    
    # Education
    education = form_data.get('education', [])
    if education:
        text_parts.append("\\nEducation:")
        for edu in education:
            text_parts.append(f"- {edu.get('degree', '')} from {edu.get('institution', '')}")
    
    # Skills
    skills = form_data.get('skills', [])
    if skills:
        text_parts.append(f"\\nSkills: {', '.join(skills)}")
    
    return "\\n".join(text_parts)

@app.route('/api/delete_ai_session', methods=['POST'])
def delete_ai_session():
    """Delete AI session data from Firestore"""
    try:
        data = request.get_json()
        session_id = data.get('session_id')
        
        if not session_id:
            return jsonify({"error": "Session ID is required"}), 400
        
        if not firebase_service:
            return jsonify({"error": "Firebase service not available"}), 500
        
        success = firebase_service.delete_ai_session_data(session_id)
        
        if success:
            return jsonify({
                "success": True,
                "message": "AI session data deleted successfully"
            })
        else:
            return jsonify({
                "error": "Failed to delete AI session data"
            }), 500
            
    except Exception as e:
        logger.error(f"Error deleting AI session: {e}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
