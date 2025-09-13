# Resume Builder Backend

A Flask-based backend API for the AI-powered Resume Builder application.

## Features

- 📄 **File Processing**: Parse PDF and DOCX resume files
- 🤖 **AI Integration**: Google Gemini API for resume parsing and optimization
- 🔥 **Firebase Integration**: Authentication, Firestore database, and file storage
- 📊 **PDF Generation**: Create professional PDF resumes from structured data
- 🎯 **Job Optimization**: AI-powered resume optimization for specific job postings
- 📝 **Cover Letter Generation**: AI-generated personalized cover letters
- 🔐 **Authentication**: Secure user authentication with Firebase Auth

## Prerequisites

- Python 3.8 or higher
- pip (Python package installer)
- Google Gemini API key
- Firebase project with Authentication and Firestore enabled

## Quick Start

### 1. Install Dependencies

Run the installation script:
```bash
install.bat
```

Or manually:
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows)
venv\\Scripts\\activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Configure Environment Variables

1. Copy the example environment file:
```bash
copy .env.example .env
```

2. Edit `.env` and add your API keys and configuration:
```env
# Google Gemini AI API Key
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration
FIREBASE_PROJECT_ID=your_firebase_project_id
# ... other Firebase config values
```

### 3. Start the Server

Run the start script:
```bash
start.bat
```

Or manually:
```bash
# Activate virtual environment
venv\\Scripts\\activate

# Start Flask server
python app.py
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /api/health` - Check service status

### Resume Processing
- `POST /api/process_resume` - Process uploaded resume file or form data
- `POST /api/optimize_resume` - Optimize resume for specific job posting
- `POST /api/generate_cover_letter` - Generate personalized cover letter

### File Operations
- `POST /api/export_pdf` - Export resume as PDF
- `POST /api/export_docx` - Export resume as DOCX

### User Data
- `POST /api/save_resume` - Save resume to user account
- `GET /api/resumes/<user_id>` - Get all user resumes

## Project Structure

```
Backend/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables template
├── install.bat           # Installation script
├── start.bat             # Startup script
└── services/
    ├── file_parser.py     # PDF/DOCX file parsing
    ├── gemini_service.py  # Google Gemini AI integration
    ├── pdf_generator.py   # PDF generation service
    └── firebase_service.py # Firebase integration
```

## Services

### File Parser Service
- Extracts text from PDF and DOCX files
- Handles various file formats and encodings
- Provides structured text output for AI processing

### Gemini AI Service
- Resume data extraction and structuring
- Job-specific resume optimization
- Cover letter generation
- Fallback handling when service is unavailable

### PDF Generator Service
- Multiple professional resume templates
- Responsive layout and styling
- Export to PDF format using ReportLab

### Firebase Service
- User authentication and token verification
- Firestore database operations
- File storage for resume documents

## Configuration

### Firebase Setup
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication and Firestore
3. Create a service account and download the credentials
4. Add the credentials to your `.env` file

### Google Gemini API Setup
1. Get an API key from Google AI Studio
2. Add it to your `.env` file as `GOOGLE_GEMINI_API_KEY`

## Development

### Running in Development Mode
```bash
# Set environment variables
set FLASK_ENV=development
set FLASK_DEBUG=True

# Start server
python app.py
```

### Running Tests
```bash
pytest
```

### Code Formatting
```bash
black .
flake8 .
```

## Production Deployment

For production deployment, consider:

1. **Use a production WSGI server** (like Gunicorn):
```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

2. **Set environment variables**:
```bash
set FLASK_ENV=production
```

3. **Configure proper CORS** for your frontend domain

4. **Use environment-specific configuration** for Firebase and other services

## Troubleshooting

### Common Issues

1. **Import Errors**: Make sure all dependencies are installed in your virtual environment
2. **API Key Issues**: Verify your environment variables are set correctly
3. **File Processing Errors**: Ensure uploaded files are valid PDF or DOCX format
4. **Firebase Errors**: Check your Firebase configuration and service account credentials

### Logs

The application logs important events and errors. Check the console output for debugging information.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
