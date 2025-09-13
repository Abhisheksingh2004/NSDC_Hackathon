import firebase_admin
from firebase_admin import credentials, firestore, storage, auth
from google.cloud.firestore import SERVER_TIMESTAMP, Query
import json
import os
from datetime import datetime

class FirebaseService:
    """Service for Firebase Firestore and Storage operations"""
    
    def __init__(self):
        # Initialize Firebase Admin SDK
        if not firebase_admin._apps:
            try:
                # Create credentials dict from environment variables
                firebase_config = {
                    "type": "service_account",
                    "project_id": os.getenv('FIREBASE_PROJECT_ID'),
                    "private_key_id": os.getenv('FIREBASE_PRIVATE_KEY_ID'),
                    "private_key": os.getenv('FIREBASE_PRIVATE_KEY', '').replace('\\n', '\n'),
                    "client_email": os.getenv('FIREBASE_CLIENT_EMAIL'),
                    "client_id": os.getenv('FIREBASE_CLIENT_ID'),
                    "auth_uri": os.getenv('FIREBASE_AUTH_URI', 'https://accounts.google.com/o/oauth2/auth'),
                    "token_uri": os.getenv('FIREBASE_TOKEN_URI', 'https://oauth2.googleapis.com/token'),
                    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
                    "client_x509_cert_url": os.getenv('FIREBASE_CLIENT_CERT_URL')
                }
                
                # Check if all required fields are present
                required_fields = ['project_id', 'private_key', 'client_email']
                missing_fields = [field for field in required_fields if not firebase_config.get(field)]
                
                if missing_fields:
                    raise ValueError(f"Missing required Firebase configuration: {missing_fields}")
                
                # Initialize Firebase with the credentials dict
                cred = credentials.Certificate(firebase_config)
                firebase_admin.initialize_app(cred, {
                    'storageBucket': f"{firebase_config['project_id']}.appspot.com"
                })
                print("Firebase initialized successfully")
                
            except Exception as e:
                print(f"Firebase initialization error: {e}")
                raise e
        
        self.db = firestore.client()
        self.bucket = storage.bucket()
    
    def verify_user_token(self, id_token):
        """
        Verify Firebase ID token and return user info
        
        Args:
            id_token (str): Firebase ID token from client
            
        Returns:
            dict: User information or None if invalid
        """
        try:
            decoded_token = auth.verify_id_token(id_token)
            return {
                'uid': decoded_token['uid'],
                'email': decoded_token.get('email'),
                'name': decoded_token.get('name'),
                'picture': decoded_token.get('picture')
            }
        except Exception as e:
            print(f"Token verification error: {e}")
            return None
    
    def save_resume(self, user_id, resume_data):
        """
        Save resume data to Firestore
        
        Args:
            user_id (str): User's UID
            resume_data (dict): Resume data to save
            
        Returns:
            str: Document ID of saved resume
        """
        try:
            # Add metadata
            resume_data['user_id'] = user_id
            resume_data['created_at'] = SERVER_TIMESTAMP
            resume_data['updated_at'] = SERVER_TIMESTAMP
            
            # Save to Firestore
            doc_ref = self.db.collection('resumes').add(resume_data)
            return doc_ref[1].id
        except Exception as e:
            print(f"Error saving resume: {e}")
            raise Exception(f"Failed to save resume: {str(e)}")
    
    def get_user_resumes(self, user_id):
        """
        Get all resumes for a specific user
        
        Args:
            user_id (str): User's UID
            
        Returns:
            list: List of resume documents
        """
        try:
            resumes = []
            docs = self.db.collection('resumes').where('user_id', '==', user_id).order_by('updated_at', direction=Query.DESCENDING).stream()
            
            for doc in docs:
                resume = doc.to_dict()
                resume['id'] = doc.id
                resumes.append(resume)
            
            return resumes
        except Exception as e:
            print(f"Error fetching resumes: {e}")
            raise Exception(f"Failed to fetch resumes: {str(e)}")
    
    def get_resume_by_id(self, resume_id, user_id=None):
        """
        Get a specific resume by ID
        
        Args:
            resume_id (str): Resume document ID
            user_id (str): Optional user ID for authorization
            
        Returns:
            dict: Resume data or None if not found
        """
        try:
            doc = self.db.collection('resumes').document(resume_id).get()
            
            if not doc.exists:
                return None
            
            resume = doc.to_dict()
            
            if not resume:
                return None
            
            # Check if user is authorized to access this resume
            if user_id and resume.get('user_id') != user_id:
                return None
            
            resume['id'] = doc.id
            return resume
        except Exception as e:
            print(f"Error fetching resume: {e}")
            return None
    
    def update_resume(self, resume_id, user_id, resume_data):
        """
        Update an existing resume
        
        Args:
            resume_id (str): Resume document ID
            user_id (str): User's UID
            resume_data (dict): Updated resume data
            
        Returns:
            bool: True if successful, False otherwise
        """
        try:
            # First, verify the user owns this resume
            existing_resume = self.get_resume_by_id(resume_id, user_id)
            if not existing_resume:
                return False
            
            # Update the resume
            resume_data['updated_at'] = SERVER_TIMESTAMP
            self.db.collection('resumes').document(resume_id).update(resume_data)
            return True
        except Exception as e:
            print(f"Error updating resume: {e}")
            return False
    
    def delete_resume(self, resume_id, user_id):
        """
        Delete a resume
        
        Args:
            resume_id (str): Resume document ID
            user_id (str): User's UID
            
        Returns:
            bool: True if successful, False otherwise
        """
        try:
            # First, verify the user owns this resume
            existing_resume = self.get_resume_by_id(resume_id, user_id)
            if not existing_resume:
                return False
            
            # Delete the resume
            self.db.collection('resumes').document(resume_id).delete()
            return True
        except Exception as e:
            print(f"Error deleting resume: {e}")
            return False
    
    def upload_file(self, file, user_id, folder='uploads'):
        """
        Upload file to Firebase Storage
        
        Args:
            file: File object to upload
            user_id (str): User's UID
            folder (str): Storage folder name
            
        Returns:
            str: Download URL of uploaded file
        """
        try:
            # Generate unique filename
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            filename = f"{folder}/{user_id}/{timestamp}_{file.filename}"
            
            # Upload to Firebase Storage
            blob = self.bucket.blob(filename)
            blob.upload_from_file(file, content_type=file.content_type)
            
            # Make the file publicly accessible
            blob.make_public()
            
            return blob.public_url
        except Exception as e:
            print(f"Error uploading file: {e}")
            raise Exception(f"Failed to upload file: {str(e)}")
    
    def save_user_profile(self, user_id, profile_data):
        """
        Save or update user profile data
        
        Args:
            user_id (str): User's UID
            profile_data (dict): Profile data to save
            
        Returns:
            bool: True if successful, False otherwise
        """
        try:
            profile_data['updated_at'] = SERVER_TIMESTAMP
            self.db.collection('users').document(user_id).set(profile_data, merge=True)
            return True
        except Exception as e:
            print(f"Error saving user profile: {e}")
            return False
    
    def get_user_profile(self, user_id):
        """
        Get user profile data
        
        Args:
            user_id (str): User's UID
            
        Returns:
            dict: User profile data or None if not found
        """
        try:
            doc = self.db.collection('users').document(user_id).get()
            if doc.exists:
                return doc.to_dict()
            return None
        except Exception as e:
            print(f"Error fetching user profile: {e}")
            return None
    
    def save_cover_letter(self, user_id, cover_letter_data):
        """
        Save cover letter to Firestore
        
        Args:
            user_id (str): User's UID
            cover_letter_data (dict): Cover letter data
            
        Returns:
            str: Document ID of saved cover letter
        """
        try:
            cover_letter_data['user_id'] = user_id
            cover_letter_data['created_at'] = SERVER_TIMESTAMP
            cover_letter_data['updated_at'] = SERVER_TIMESTAMP
            
            doc_ref = self.db.collection('cover_letters').add(cover_letter_data)
            return doc_ref[1].id
        except Exception as e:
            print(f"Error saving cover letter: {e}")
            raise Exception(f"Failed to save cover letter: {str(e)}")
    
    def get_user_cover_letters(self, user_id):
        """
        Get all cover letters for a specific user
        
        Args:
            user_id (str): User's UID
            
        Returns:
            list: List of cover letter documents
        """
        try:
            cover_letters = []
            docs = self.db.collection('cover_letters').where('user_id', '==', user_id).order_by('updated_at', direction=Query.DESCENDING).stream()
            
            for doc in docs:
                cover_letter = doc.to_dict()
                cover_letter['id'] = doc.id
                cover_letters.append(cover_letter)
            
            return cover_letters
        except Exception as e:
            print(f"Error fetching cover letters: {e}")
            raise Exception(f"Failed to fetch cover letters: {str(e)}")
    
    def delete_ai_session_data(self, session_id):
        """
        Delete AI session data from Firestore

        Args:
            session_id (str): Session ID to delete

        Returns:
            bool: True if deletion was successful, False otherwise
        """
        try:
            docs = self.db.collection('ai_sessions').where('session_id', '==', session_id).stream()
            for doc in docs:
                doc.reference.delete()
            print(f"AI session data for session_id {session_id} deleted successfully.")
            return True
        except Exception as e:
            print(f"Error deleting AI session data: {e}")
            return False
