try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False

import json
import os
from typing import Dict, Any, List
import logging
import re

logger = logging.getLogger(__name__)

class GeminiService:
    """Service for interacting with Google Gemini API"""
    
    def __init__(self):
        # Configure Gemini API
        self.model = None
        
        if not GEMINI_AVAILABLE:
            logger.warning("google-generativeai package not installed. Gemini features will not be available.")
            return
            
        api_key = os.getenv('GOOGLE_GEMINI_API_KEY')
        if not api_key:
            logger.warning("GOOGLE_GEMINI_API_KEY not found in environment variables")
        else:
            try:
                genai.configure(api_key=api_key)
                self.model = genai.GenerativeModel('gemini-1.5-flash')
                logger.info("Gemini API configured successfully")
            except Exception as e:
                logger.error(f"Failed to configure Gemini API: {e}")
                self.model = None
    
    def is_available(self):
        """Check if Gemini API is available"""
        return self.model is not None
    
    def extract_resume_data(self, resume_text: str) -> Dict[str, Any]:
        """
        Extract and structure resume data from raw text using Gemini AI
        
        Args:
            resume_text (str): Raw text extracted from resume
            
        Returns:
            Dict[str, Any]: Structured resume data
        """
        if not self.model:
            # Fallback: return basic structure if API not available
            return self._create_fallback_structure(resume_text)
        
        prompt = f"""
        You are an expert resume parser. Extract and structure the following resume text into a clean, ATS-friendly JSON format.

        IMPORTANT RULES:
        1. NEVER invent or fabricate information that is not present in the text
        2. If information is missing, leave fields as empty strings or empty arrays
        3. Clean up any formatting issues and improve grammar
        4. Make the content ATS-friendly by using standard keywords
        5. Return ONLY valid JSON without any markdown formatting or code blocks

        Required JSON structure:
        {{
          "contact": {{
            "name": "",
            "email": "",
            "phone": "",
            "linkedin": "",
            "github": "",
            "location": "",
            "website": ""
          }},
          "summary": "",
          "education": [
            {{
              "degree": "",
              "institution": "",
              "start_date": "",
              "end_date": "",
              "description": "",
              "gpa": "",
              "current": false
            }}
          ],
          "experience": [
            {{
              "title": "",
              "company": "",
              "start_date": "",
              "end_date": "",
              "description": "",
              "current": false
            }}
          ],
          "skills": [],
          "projects": [
            {{
              "title": "",
              "description": "",
              "technologies": "",
              "link": "",
              "github": ""
            }}
          ],
          "certifications": [],
          "achievements": []
        }}

        Resume text to parse:
        {resume_text}
        """
        
        try:
            response = self.model.generate_content(prompt)
            result = response.text.strip()
            
            # Clean up response (remove markdown formatting if present)
            if result.startswith('```json'):
                result = result[7:]
            if result.endswith('```'):
                result = result[:-3]
            
            parsed_data = json.loads(result)
            return self._validate_and_clean_data(parsed_data)
            
        except Exception as e:
            logger.error(f"Error extracting resume data with Gemini: {str(e)}")
            return self._create_fallback_structure(resume_text)
    
    def enhance_resume_data(self, resume_data: Dict[str, Any], section: str = 'all') -> Dict[str, Any]:
        """
        Enhance existing resume data using Gemini AI
        
        Args:
            resume_data (Dict[str, Any]): Current resume data
            section (str): Specific section to enhance or 'all'
            
        Returns:
            Dict[str, Any]: Enhanced resume data
        """
        if not self.model:
            return resume_data
        
        prompt = f"""
        You are a professional resume writer. Enhance the following resume data to make it more ATS-friendly and compelling.

        RULES:
        1. Improve grammar, clarity, and impact
        2. Use action verbs and quantifiable achievements
        3. Ensure ATS-friendly keywords
        4. Maintain truthfulness - only enhance existing content, don't add new facts
        5. Return the same JSON structure with enhanced content
        6. Focus on the '{section}' section if specified, otherwise enhance all sections

        Current resume data:
        {json.dumps(resume_data, indent=2)}

        Return enhanced JSON:
        """
        
        try:
            response = self.model.generate_content(prompt)
            result = response.text.strip()
            
            # Clean up response
            if result.startswith('```json'):
                result = result[7:]
            if result.endswith('```'):
                result = result[:-3]
            
            enhanced_data = json.loads(result)
            return self._validate_and_clean_data(enhanced_data)
            
        except Exception as e:
            logger.error(f"Error enhancing resume data with Gemini: {str(e)}")
            return resume_data
    
    def optimize_for_job(self, resume_data: Dict[str, Any], job_description: str) -> Dict[str, Any]:
        """
        Optimize resume for a specific job description
        
        Args:
            resume_data (Dict[str, Any]): Current resume data
            job_description (str): Target job description
            
        Returns:
            Dict[str, Any]: Optimized resume data with recommendations
        """
        if not self.model:
            return resume_data
        
        prompt = f"""
        You are a career coach specializing in ATS optimization. Optimize the following resume for the given job description.

        TASKS:
        1. Analyze the job requirements and identify key skills/keywords
        2. Adjust the summary to better match the role
        3. Reorder and emphasize relevant experience
        4. Suggest additional relevant skills that the candidate might have
        5. Provide optimization recommendations

        Job Description:
        {job_description}

        Current Resume:
        {json.dumps(resume_data, indent=2)}

        Return JSON with optimized resume data and recommendations:
        {{
          "contact": {{ ... }},
          "summary": "optimized summary",
          "education": [...],
          "experience": [...],
          "skills": [...],
          "projects": [...],
          "certifications": [...],
          "achievements": [...],
          "recommendations": [
            "List of specific optimization suggestions",
            "Based on job requirements analysis"
          ]
        }}
        """
        
        try:
            response = self.model.generate_content(prompt)
            result = response.text.strip()
            
            # Clean up response
            if result.startswith('```json'):
                result = result[7:]
            if result.endswith('```'):
                result = result[:-3]
            
            optimized_data = json.loads(result)
            return self._validate_and_clean_data(optimized_data)
            
        except Exception as e:
            logger.error(f"Error optimizing resume with Gemini: {str(e)}")
            return resume_data
    
    def generate_cover_letter(self, resume_data: Dict[str, Any], job_description: str, 
                            company_name: str, position: str = "") -> str:
        """
        Generate a personalized cover letter
        
        Args:
            resume_data (Dict[str, Any]): Resume data
            job_description (str): Job description
            company_name (str): Company name
            position (str): Position title
            
        Returns:
            str: Generated cover letter
        """
        if not self.model:
            return self._create_fallback_cover_letter(company_name, position)
        
        prompt = f"""
        You are a professional cover letter writer. Create a compelling, personalized cover letter based on the resume and job description.

        REQUIREMENTS:
        1. Professional tone and structure
        2. 3-4 paragraphs maximum
        3. Highlight relevant experience and skills from the resume
        4. Show enthusiasm for the specific role and company
        5. Include specific examples from the candidate's background
        6. End with a strong call to action

        Resume Data:
        {json.dumps(resume_data, indent=2)}

        Job Description:
        {job_description}

        Company: {company_name}
        Position: {position}

        Generate a professional cover letter:
        """
        
        try:
            response = self.model.generate_content(prompt)
            return response.text.strip()
            
        except Exception as e:
            logger.error(f"Error generating cover letter with Gemini: {str(e)}")
            return self._create_fallback_cover_letter(company_name, position)
    
    def _create_fallback_structure(self, resume_text: str) -> Dict[str, Any]:
        """Create a basic structure when AI is not available"""
        return {
            "contact": {
                "name": "",
                "email": "",
                "phone": "",
                "linkedin": "",
                "github": "",
                "location": "",
                "website": ""
            },
            "summary": "",
            "education": [],
            "experience": [],
            "skills": [],
            "projects": [],
            "certifications": [],
            "achievements": []
        }
    
    def _create_fallback_cover_letter(self, company_name: str, position: str) -> str:
        """Create a basic cover letter template when AI is not available"""
        return f"""Dear Hiring Manager,

I am writing to express my interest in the {position} position at {company_name}. Based on my background and experience, I believe I would be a valuable addition to your team.

My experience and skills align well with the requirements for this role. I am excited about the opportunity to contribute to {company_name}'s success and would welcome the chance to discuss how my background can benefit your organization.

Thank you for considering my application. I look forward to hearing from you soon.

Sincerely,
[Your Name]"""
    
    def _validate_and_clean_data(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Validate and clean the structured data"""
        # Ensure all required fields exist
        required_structure = {
            "contact": {
                "name": "",
                "email": "",
                "phone": "",
                "linkedin": "",
                "github": "",
                "location": "",
                "website": ""
            },
            "summary": "",
            "education": [],
            "experience": [],
            "skills": [],
            "projects": [],
            "certifications": [],
            "achievements": []
        }
        
        # Merge with required structure to ensure all fields exist
        for key, default_value in required_structure.items():
            if key not in data:
                data[key] = default_value
            elif key == "contact" and isinstance(data[key], dict):
                for contact_key, contact_default in default_value.items():
                    if contact_key not in data[key]:
                        data[key][contact_key] = contact_default
        
        return data
