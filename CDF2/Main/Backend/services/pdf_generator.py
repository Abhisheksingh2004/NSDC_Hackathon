from reportlab.lib.pagesizes import letter, A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
import io
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class PDFGenerator:
    """Service for generating PDF resumes"""
    
    def __init__(self):
        self.styles = getSampleStyleSheet()
        self._setup_custom_styles()
    
    def _setup_custom_styles(self):
        """Setup custom paragraph styles for different templates"""
        
        # Header style
        self.styles.add(ParagraphStyle(
            name='CustomTitle',
            parent=self.styles['Heading1'],
            fontSize=24,
            spaceAfter=12,
            alignment=TA_CENTER,
            textColor=colors.HexColor('#2563eb')
        ))
        
        # Contact info style
        self.styles.add(ParagraphStyle(
            name='ContactInfo',
            parent=self.styles['Normal'],
            fontSize=11,
            alignment=TA_CENTER,
            spaceAfter=12
        ))
        
        # Section header style
        self.styles.add(ParagraphStyle(
            name='SectionHeader',
            parent=self.styles['Heading2'],
            fontSize=14,
            spaceBefore=12,
            spaceAfter=6,
            textColor=colors.HexColor('#1f2937'),
            borderWidth=1,
            borderColor=colors.HexColor('#e5e7eb'),
            borderPadding=3
        ))
        
        # Job title style
        self.styles.add(ParagraphStyle(
            name='JobTitle',
            parent=self.styles['Normal'],
            fontSize=12,
            spaceBefore=6,
            spaceAfter=2,
            fontName='Helvetica-Bold'
        ))
        
        # Company/Institution style
        self.styles.add(ParagraphStyle(
            name='Institution',
            parent=self.styles['Normal'],
            fontSize=11,
            spaceAfter=2,
            textColor=colors.HexColor('#2563eb')
        ))
        
        # Date style
        self.styles.add(ParagraphStyle(
            name='DateRange',
            parent=self.styles['Normal'],
            fontSize=10,
            alignment=TA_RIGHT,
            textColor=colors.HexColor('#6b7280')
        ))
        
        # Additional styles for templates
        if 'DateStyle' not in self.styles:
            self.styles.add(ParagraphStyle(
                name='DateStyle',
                parent=self.styles['Normal'],
                fontSize=10,
                textColor=colors.HexColor('#6b7280'),
                fontName='Helvetica-Oblique',
                spaceAfter=6
            ))
        
        if 'JobTitle' not in self.styles:
            self.styles.add(ParagraphStyle(
                name='JobTitle',
                parent=self.styles['Normal'],
                fontSize=12,
                textColor=colors.HexColor('#1f2937'),
                fontName='Helvetica-Bold',
                spaceAfter=4
            ))
        
        if 'BulletPoint' not in self.styles:
            self.styles.add(ParagraphStyle(
                name='BulletPoint',
                parent=self.styles['Normal'],
                fontSize=11,
                leftIndent=20,
                bulletIndent=10,
                spaceAfter=3,
                textColor=colors.HexColor('#6b7280')
            ))
    
    def generate_pdf(self, resume_data: Dict[str, Any], template_id: str) -> io.BytesIO:
        """
        Generate PDF resume based on template
        
        Args:
            resume_data (Dict[str, Any]): Structured resume data
            template_id (str): Template identifier
            
        Returns:
            io.BytesIO: PDF buffer
        """
        buffer = io.BytesIO()
        
        try:
            if template_id == 'template1':
                return self._generate_template1(resume_data, buffer)
            elif template_id == 'template2':
                return self._generate_template2(resume_data, buffer)
            elif template_id == 'template3':
                return self._generate_template3(resume_data, buffer)
            elif template_id == 'template4':
                return self._generate_template4(resume_data, buffer)
            else:
                # Default to template1
                return self._generate_template1(resume_data, buffer)
                
        except Exception as e:
            logger.error(f"Error generating PDF: {str(e)}")
            raise
    
    def _generate_template1(self, resume_data: Dict[str, Any], buffer: io.BytesIO) -> io.BytesIO:
        """Generate minimal template PDF"""
        doc = SimpleDocTemplate(buffer, pagesize=letter, 
                              rightMargin=72, leftMargin=72,
                              topMargin=72, bottomMargin=18)
        
        story = []
        
        # Header
        contact = resume_data.get('contact', {})
        name = contact.get('name', 'Your Name')
        story.append(Paragraph(name, self.styles['CustomTitle']))
        
        # Contact info
        contact_info = []
        if contact.get('email'):
            contact_info.append(contact['email'])
        if contact.get('phone'):
            contact_info.append(contact['phone'])
        if contact.get('location'):
            contact_info.append(contact['location'])
        
        if contact_info:
            story.append(Paragraph(' • '.join(contact_info), self.styles['ContactInfo']))
        
        # Links
        links = []
        if contact.get('linkedin'):
            links.append(f'<a href="{contact["linkedin"]}">LinkedIn</a>')
        if contact.get('github'):
            links.append(f'<a href="{contact["github"]}">GitHub</a>')
        if contact.get('website'):
            links.append(f'<a href="{contact["website"]}">Portfolio</a>')
        
        if links:
            story.append(Paragraph(' • '.join(links), self.styles['ContactInfo']))
        
        story.append(Spacer(1, 12))
        
        # Summary
        if resume_data.get('summary'):
            story.append(Paragraph('PROFESSIONAL SUMMARY', self.styles['SectionHeader']))
            story.append(Paragraph(resume_data['summary'], self.styles['Normal']))
            story.append(Spacer(1, 12))
        
        # Experience
        experience = resume_data.get('experience', [])
        if experience:
            story.append(Paragraph('PROFESSIONAL EXPERIENCE', self.styles['SectionHeader']))
            for exp in experience:
                # Create table for job title and dates
                exp_data = [
                    [exp.get('title', ''), self._format_date_range(exp.get('start_date'), exp.get('end_date'), exp.get('current', False))],
                    [exp.get('company', ''), '']
                ]
                exp_table = Table(exp_data, colWidths=[4*inch, 2*inch])
                exp_table.setStyle(TableStyle([
                    ('FONTNAME', (0,0), (0,0), 'Helvetica-Bold'),
                    ('FONTSIZE', (0,0), (0,0), 12),
                    ('FONTNAME', (0,1), (0,1), 'Helvetica'),
                    ('FONTSIZE', (0,1), (0,1), 11),
                    ('TEXTCOLOR', (0,1), (0,1), colors.HexColor('#2563eb')),
                    ('FONTSIZE', (1,0), (1,0), 10),
                    ('TEXTCOLOR', (1,0), (1,0), colors.HexColor('#6b7280')),
                    ('ALIGN', (1,0), (1,1), 'RIGHT'),
                    ('VALIGN', (0,0), (-1,-1), 'TOP'),
                ]))
                story.append(exp_table)
                
                if exp.get('description'):
                    story.append(Spacer(1, 6))
                    story.append(Paragraph(exp['description'], self.styles['Normal']))
                
                story.append(Spacer(1, 12))
        
        # Education
        education = resume_data.get('education', [])
        if education:
            story.append(Paragraph('EDUCATION', self.styles['SectionHeader']))
            for edu in education:
                edu_data = [
                    [edu.get('degree', ''), self._format_date_range(edu.get('start_date'), edu.get('end_date'), edu.get('current', False))],
                    [edu.get('institution', ''), '']
                ]
                edu_table = Table(edu_data, colWidths=[4*inch, 2*inch])
                edu_table.setStyle(TableStyle([
                    ('FONTNAME', (0,0), (0,0), 'Helvetica-Bold'),
                    ('FONTSIZE', (0,0), (0,0), 11),
                    ('FONTNAME', (0,1), (0,1), 'Helvetica'),
                    ('FONTSIZE', (0,1), (0,1), 10),
                    ('TEXTCOLOR', (0,1), (0,1), colors.HexColor('#2563eb')),
                    ('FONTSIZE', (1,0), (1,0), 10),
                    ('TEXTCOLOR', (1,0), (1,0), colors.HexColor('#6b7280')),
                    ('ALIGN', (1,0), (1,1), 'RIGHT'),
                    ('VALIGN', (0,0), (-1,-1), 'TOP'),
                ]))
                story.append(edu_table)
                story.append(Spacer(1, 8))
        
        # Skills
        skills = resume_data.get('skills', [])
        if skills:
            story.append(Paragraph('SKILLS', self.styles['SectionHeader']))
            skills_text = ' • '.join(skills)
            story.append(Paragraph(skills_text, self.styles['Normal']))
            story.append(Spacer(1, 12))
        
        # Projects
        projects = resume_data.get('projects', [])
        if projects:
            story.append(Paragraph('PROJECTS', self.styles['SectionHeader']))
            for project in projects:
                story.append(Paragraph(project.get('title', ''), self.styles['JobTitle']))
                if project.get('description'):
                    story.append(Paragraph(project['description'], self.styles['Normal']))
                if project.get('technologies'):
                    story.append(Paragraph(f"<b>Technologies:</b> {project['technologies']}", self.styles['Normal']))
                story.append(Spacer(1, 8))
        
        # Build PDF
        doc.build(story)
        buffer.seek(0)
        return buffer
    
    def _generate_template2(self, resume_data: Dict[str, Any], buffer: io.BytesIO) -> io.BytesIO:
        """Generate professional two-column template"""
        doc = SimpleDocTemplate(buffer, pagesize=letter, 
                              rightMargin=50, leftMargin=50,
                              topMargin=50, bottomMargin=18)
        
        story = []
        contact = resume_data.get('contact', {})
        
        # Header with blue background
        header_style = ParagraphStyle(
            'HeaderStyle',
            parent=self.styles['CustomTitle'],
            fontSize=26,
            textColor=colors.white,
            backColor=colors.HexColor('#1e40af'),
            alignment=TA_CENTER,
            spaceBefore=0,
            spaceAfter=15
        )
        
        story.append(Paragraph(f"<b>{contact.get('name', 'Professional Resume')}</b>", header_style))
        
        # Contact info in smaller font
        contact_info = []
        if contact.get('email'):
            contact_info.append(contact['email'])
        if contact.get('phone'):
            contact_info.append(contact['phone'])
        if contact.get('location'):
            contact_info.append(contact['location'])
        
        if contact_info:
            story.append(Paragraph(' | '.join(contact_info), self.styles['ContactInfo']))
        
        story.append(Spacer(1, 20))
        
        # Professional summary
        if resume_data.get('summary'):
            story.append(Paragraph('<b>PROFESSIONAL SUMMARY</b>', self.styles['SectionHeader']))
            story.append(Paragraph(resume_data['summary'], self.styles['BodyText']))
            story.append(Spacer(1, 15))
        
        # Two-column layout for skills and experience
        self._add_section_content(story, resume_data)
        
        doc.build(story)
        buffer.seek(0)
        return buffer
    
    def _generate_template3(self, resume_data: Dict[str, Any], buffer: io.BytesIO) -> io.BytesIO:
        """Generate creative template with colors"""
        doc = SimpleDocTemplate(buffer, pagesize=letter, 
                              rightMargin=60, leftMargin=60,
                              topMargin=60, bottomMargin=18)
        
        story = []
        contact = resume_data.get('contact', {})
        
        # Creative header with gradient-like effect (using colored background)
        header_style = ParagraphStyle(
            'CreativeHeader',
            parent=self.styles['CustomTitle'],
            fontSize=28,
            textColor=colors.HexColor('#dc2626'),
            alignment=TA_CENTER,
            spaceBefore=0,
            spaceAfter=10
        )
        
        story.append(Paragraph(f"<b>{contact.get('name', 'Creative Resume')}</b>", header_style))
        
        # Colorful contact info
        contact_style = ParagraphStyle(
            'ColorfulContact',
            parent=self.styles['ContactInfo'],
            textColor=colors.HexColor('#059669'),
            fontSize=12
        )
        
        contact_info = []
        if contact.get('email'):
            contact_info.append(f"✉ {contact['email']}")
        if contact.get('phone'):
            contact_info.append(f"📞 {contact['phone']}")
        if contact.get('location'):
            contact_info.append(f"📍 {contact['location']}")
        
        if contact_info:
            story.append(Paragraph(' • '.join(contact_info), contact_style))
        
        story.append(Spacer(1, 25))
        
        # Colored section headers
        creative_section_style = ParagraphStyle(
            'CreativeSectionHeader',
            parent=self.styles['SectionHeader'],
            fontSize=16,
            textColor=colors.HexColor('#7c3aed'),
            borderWidth=2,
            borderColor=colors.HexColor('#7c3aed'),
            borderPadding=5
        )
        
        # Summary with creative styling
        if resume_data.get('summary'):
            story.append(Paragraph('<b>💼 ABOUT ME</b>', creative_section_style))
            story.append(Paragraph(resume_data['summary'], self.styles['BodyText']))
            story.append(Spacer(1, 15))
        
        self._add_section_content_creative(story, resume_data, creative_section_style)
        
        doc.build(story)
        buffer.seek(0)
        return buffer
    
    def _generate_template4(self, resume_data: Dict[str, Any], buffer: io.BytesIO) -> io.BytesIO:
        """Generate modern timeline template"""
        doc = SimpleDocTemplate(buffer, pagesize=letter, 
                              rightMargin=55, leftMargin=55,
                              topMargin=55, bottomMargin=18)
        
        story = []
        contact = resume_data.get('contact', {})
        
        # Modern minimal header
        modern_header_style = ParagraphStyle(
            'ModernHeader',
            parent=self.styles['CustomTitle'],
            fontSize=24,
            textColor=colors.HexColor('#374151'),
            alignment=TA_LEFT,
            spaceBefore=0,
            spaceAfter=8,
            borderWidth=0,
            borderColor=colors.HexColor('#d1d5db'),
            borderPadding=0
        )
        
        story.append(Paragraph(f"<b>{contact.get('name', 'Modern Resume')}</b>", modern_header_style))
        
        # Subtle contact line
        if any(contact.get(k) for k in ['email', 'phone', 'location']):
            contact_line = ' • '.join(filter(None, [
                contact.get('email', ''),
                contact.get('phone', ''),
                contact.get('location', '')
            ]))
            
            modern_contact_style = ParagraphStyle(
                'ModernContact',
                parent=self.styles['ContactInfo'],
                alignment=TA_LEFT,
                fontSize=11,
                textColor=colors.HexColor('#6b7280')
            )
            
            story.append(Paragraph(contact_line, modern_contact_style))
        
        story.append(Spacer(1, 20))
        
        # Timeline-style sections
        timeline_section_style = ParagraphStyle(
            'TimelineSection',
            parent=self.styles['SectionHeader'],
            fontSize=14,
            textColor=colors.HexColor('#111827'),
            alignment=TA_LEFT,
            borderWidth=1,
            borderColor=colors.HexColor('#e5e7eb'),
            leftIndent=10,
            borderPadding=3
        )
        
        if resume_data.get('summary'):
            story.append(Paragraph('<b>Summary</b>', timeline_section_style))
            story.append(Paragraph(resume_data['summary'], self.styles['BodyText']))
            story.append(Spacer(1, 15))
        
        self._add_section_content_timeline(story, resume_data, timeline_section_style)
        
        doc.build(story)
        buffer.seek(0)
        return buffer
    
    def _format_date_range(self, start_date: str, end_date: str, is_current: bool) -> str:
        """Format date range for display"""
        if not start_date:
            return ''
        
        start = self._format_date(start_date)
        
        if is_current:
            return f"{start} - Present"
        elif end_date:
            end = self._format_date(end_date)
            return f"{start} - {end}"
        else:
            return start
    
    def _format_date(self, date_string: str) -> str:
        """Format date string for display"""
        if not date_string:
            return ''
        
        try:
            from datetime import datetime
            date_obj = datetime.strptime(date_string + '-01', '%Y-%m-%d')
            return date_obj.strftime('%b %Y')
        except:
            return date_string
    
    def _add_section_content(self, story, resume_data):
        """Add sections with professional formatting"""
        # Experience section
        if resume_data.get('experience'):
            story.append(Paragraph('<b>EXPERIENCE</b>', self.styles['SectionHeader']))
            for exp in resume_data['experience']:
                # Job title and company
                title_company = f"<b>{exp.get('title', '')}</b> at {exp.get('company', '')}"
                story.append(Paragraph(title_company, self.styles['JobTitle']))
                
                # Date range
                date_range = self._format_date_range(
                    exp.get('startDate', ''), 
                    exp.get('endDate', ''), 
                    exp.get('isCurrent', False)
                )
                if date_range:
                    story.append(Paragraph(date_range, self.styles['DateStyle']))
                
                # Responsibilities
                if exp.get('responsibilities'):
                    for resp in exp['responsibilities']:
                        story.append(Paragraph(f"• {resp}", self.styles['BulletPoint']))
                
                story.append(Spacer(1, 12))
        
        # Education section
        if resume_data.get('education'):
            story.append(Paragraph('<b>EDUCATION</b>', self.styles['SectionHeader']))
            for edu in resume_data['education']:
                degree_school = f"<b>{edu.get('degree', '')}</b> - {edu.get('school', '')}"
                story.append(Paragraph(degree_school, self.styles['JobTitle']))
                
                date_range = self._format_date_range(
                    edu.get('startDate', ''), 
                    edu.get('endDate', ''), 
                    False
                )
                if date_range:
                    story.append(Paragraph(date_range, self.styles['DateStyle']))
                
                if edu.get('gpa'):
                    story.append(Paragraph(f"GPA: {edu['gpa']}", self.styles['BodyText']))
                
                story.append(Spacer(1, 12))
        
        # Skills section
        if resume_data.get('skills'):
            story.append(Paragraph('<b>SKILLS</b>', self.styles['SectionHeader']))
            skills_text = ' • '.join(resume_data['skills'])
            story.append(Paragraph(skills_text, self.styles['BodyText']))
            story.append(Spacer(1, 12))
        
        # Projects section
        if resume_data.get('projects'):
            story.append(Paragraph('<b>PROJECTS</b>', self.styles['SectionHeader']))
            for project in resume_data['projects']:
                project_title = f"<b>{project.get('name', '')}</b>"
                story.append(Paragraph(project_title, self.styles['JobTitle']))
                
                if project.get('description'):
                    story.append(Paragraph(project['description'], self.styles['BodyText']))
                
                if project.get('technologies'):
                    tech_text = f"Technologies: {', '.join(project['technologies'])}"
                    story.append(Paragraph(tech_text, self.styles['BodyText']))
                
                story.append(Spacer(1, 12))

    def _add_section_content_creative(self, story, resume_data, section_style):
        """Add sections with creative formatting"""
        # Experience section with creative icons
        if resume_data.get('experience'):
            story.append(Paragraph('<b>🚀 EXPERIENCE</b>', section_style))
            for exp in resume_data['experience']:
                title_company = f"<b>{exp.get('title', '')}</b> @ {exp.get('company', '')}"
                story.append(Paragraph(title_company, self.styles['JobTitle']))
                
                date_range = self._format_date_range(
                    exp.get('startDate', ''), 
                    exp.get('endDate', ''), 
                    exp.get('isCurrent', False)
                )
                if date_range:
                    story.append(Paragraph(f"📅 {date_range}", self.styles['DateStyle']))
                
                if exp.get('responsibilities'):
                    for resp in exp['responsibilities']:
                        story.append(Paragraph(f"▸ {resp}", self.styles['BulletPoint']))
                
                story.append(Spacer(1, 12))
        
        # Education with creative styling
        if resume_data.get('education'):
            story.append(Paragraph('<b>🎓 EDUCATION</b>', section_style))
            for edu in resume_data['education']:
                degree_school = f"<b>{edu.get('degree', '')}</b> • {edu.get('school', '')}"
                story.append(Paragraph(degree_school, self.styles['JobTitle']))
                
                date_range = self._format_date_range(
                    edu.get('startDate', ''), 
                    edu.get('endDate', ''), 
                    False
                )
                if date_range:
                    story.append(Paragraph(f"📅 {date_range}", self.styles['DateStyle']))
                
                story.append(Spacer(1, 12))
        
        # Skills with visual emphasis
        if resume_data.get('skills'):
            story.append(Paragraph('<b>⚡ SKILLS</b>', section_style))
            skills_text = ' ◆ '.join(resume_data['skills'])
            story.append(Paragraph(skills_text, self.styles['BodyText']))
            story.append(Spacer(1, 12))
        
        # Projects with creative presentation
        if resume_data.get('projects'):
            story.append(Paragraph('<b>💻 PROJECTS</b>', section_style))
            for project in resume_data['projects']:
                project_title = f"<b>🔨 {project.get('name', '')}</b>"
                story.append(Paragraph(project_title, self.styles['JobTitle']))
                
                if project.get('description'):
                    story.append(Paragraph(project['description'], self.styles['BodyText']))
                
                story.append(Spacer(1, 12))

    def _add_section_content_timeline(self, story, resume_data, section_style):
        """Add sections with timeline formatting"""
        # Experience with timeline style
        if resume_data.get('experience'):
            story.append(Paragraph('<b>Experience Timeline</b>', section_style))
            story.append(Spacer(1, 8))
            
            for exp in resume_data['experience']:
                # Timeline entry
                timeline_entry = ParagraphStyle(
                    'TimelineEntry',
                    parent=self.styles['JobTitle'],
                    leftIndent=20,
                    bulletIndent=10,
                    fontSize=12
                )
                
                title_company = f"<b>{exp.get('title', '')}</b> | {exp.get('company', '')}"
                story.append(Paragraph(title_company, timeline_entry))
                
                date_range = self._format_date_range(
                    exp.get('startDate', ''), 
                    exp.get('endDate', ''), 
                    exp.get('isCurrent', False)
                )
                if date_range:
                    story.append(Paragraph(date_range, self.styles['DateStyle']))
                
                if exp.get('responsibilities'):
                    for resp in exp['responsibilities'][:3]:  # Limit to 3 for timeline
                        story.append(Paragraph(f"→ {resp}", self.styles['BulletPoint']))
                
                story.append(Spacer(1, 15))
        
        # Education timeline
        if resume_data.get('education'):
            story.append(Paragraph('<b>Education</b>', section_style))
            for edu in resume_data['education']:
                degree_school = f"<b>{edu.get('degree', '')}</b> | {edu.get('school', '')}"
                story.append(Paragraph(degree_school, self.styles['JobTitle']))
                
                date_range = self._format_date_range(
                    edu.get('startDate', ''), 
                    edu.get('endDate', ''), 
                    False
                )
                if date_range:
                    story.append(Paragraph(date_range, self.styles['DateStyle']))
                
                story.append(Spacer(1, 12))
        
        # Skills in compact format
        if resume_data.get('skills'):
            story.append(Paragraph('<b>Core Skills</b>', section_style))
            # Group skills for better presentation
            skills_chunks = [resume_data['skills'][i:i+4] for i in range(0, len(resume_data['skills']), 4)]
            for chunk in skills_chunks:
                skills_line = ' | '.join(chunk)
                story.append(Paragraph(skills_line, self.styles['BodyText']))
            story.append(Spacer(1, 12))
