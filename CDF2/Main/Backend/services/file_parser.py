import pdfplumber
import docx
from werkzeug.utils import secure_filename
import os
import tempfile

class FileParser:
    """Service for parsing PDF and DOCX files"""
    
    def __init__(self):
        self.allowed_extensions = {'pdf', 'docx'}
    
    def is_allowed_file(self, filename):
        """Check if file extension is allowed"""
        return '.' in filename and \
               filename.rsplit('.', 1)[1].lower() in self.allowed_extensions
    
    def parse_file(self, file):
        """
        Parse uploaded file and extract text content
        
        Args:
            file: FileStorage object from Flask request
            
        Returns:
            str: Extracted text content
        """
        if not self.is_allowed_file(file.filename):
            raise ValueError(f"File type not supported. Allowed types: {', '.join(self.allowed_extensions)}")
        
        # Save file temporarily
        with tempfile.NamedTemporaryFile(delete=False) as tmp_file:
            file.save(tmp_file.name)
            tmp_file_path = tmp_file.name
        
        try:
            file_extension = file.filename.rsplit('.', 1)[1].lower()
            
            if file_extension == 'pdf':
                return self._parse_pdf(tmp_file_path)
            elif file_extension == 'docx':
                return self._parse_docx(tmp_file_path)
            else:
                raise ValueError(f"Unsupported file type: {file_extension}")
        
        finally:
            # Clean up temporary file
            if os.path.exists(tmp_file_path):
                os.unlink(tmp_file_path)
    
    def _parse_pdf(self, file_path):
        """
        Extract text from PDF file using pdfplumber
        
        Args:
            file_path (str): Path to PDF file
            
        Returns:
            str: Extracted text content
        """
        text_content = []
        
        try:
            with pdfplumber.open(file_path) as pdf:
                for page in pdf.pages:
                    text = page.extract_text()
                    if text:
                        text_content.append(text)
        except Exception as e:
            raise ValueError(f"Failed to parse PDF: {str(e)}")
        
        if not text_content:
            raise ValueError("No text content found in PDF")
        
        return '\\n'.join(text_content)
    
    def _parse_docx(self, file_path):
        """
        Extract text from DOCX file using python-docx
        
        Args:
            file_path (str): Path to DOCX file
            
        Returns:
            str: Extracted text content
        """
        text_content = []
        
        try:
            doc = docx.Document(file_path)
            
            for paragraph in doc.paragraphs:
                if paragraph.text.strip():
                    text_content.append(paragraph.text.strip())
            
            # Also extract text from tables
            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        if cell.text.strip():
                            text_content.append(cell.text.strip())
        
        except Exception as e:
            raise ValueError(f"Failed to parse DOCX: {str(e)}")
        
        if not text_content:
            raise ValueError("No text content found in DOCX")
        
        return '\\n'.join(text_content)
    
    def validate_file_size(self, file, max_size_mb=5):
        """
        Validate file size
        
        Args:
            file: FileStorage object
            max_size_mb (int): Maximum file size in MB
            
        Returns:
            bool: True if file size is valid
        """
        file.seek(0, 2)  # Seek to end of file
        file_size = file.tell()
        file.seek(0)  # Reset file pointer
        
        max_size_bytes = max_size_mb * 1024 * 1024
        return file_size <= max_size_bytes
