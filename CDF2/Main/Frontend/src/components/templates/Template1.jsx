import React from 'react';

export default function Template1({ data }) {
  const { contact, summary, experience, education, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-black font-sans text-sm leading-tight"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '15mm',
        margin: '0 auto',
        fontFamily: 'Arial, sans-serif',
        fontSize: '11px',
        lineHeight: '1.4'
      }}>
      {/* Header */}
      <header className="mb-4 page-break-avoid">
        <h1 className="text-2xl font-bold text-black mb-2" style={{ fontSize: '22px', marginBottom: '8px' }}>
          {contact.name || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-3 text-gray-800 text-sm mb-1" style={{ fontSize: '10px', marginBottom: '4px' }}>
          {contact.email && <span>{contact.email}</span>}
          {contact.phone && contact.email && <span>•</span>}
          {contact.phone && <span>{contact.phone}</span>}
          {contact.location && (contact.email || contact.phone) && <span>•</span>}
          {contact.location && <span>{contact.location}</span>}
        </div>
        <div className="flex flex-wrap gap-3 text-gray-800 text-sm" style={{ fontSize: '10px' }}>
          {contact.linkedin && (
            <span className="text-blue-800">{contact.linkedin}</span>
          )}
          {contact.github && contact.linkedin && <span>•</span>}
          {contact.github && (
            <span className="text-blue-800">{contact.github}</span>
          )}
          {contact.website && (contact.linkedin || contact.github) && <span>•</span>}
          {contact.website && (
            <span className="text-blue-800">{contact.website}</span>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-4 page-break-avoid" style={{ marginBottom: '12px' }}>
          <h2 className="text-base font-bold text-black mb-2 border-b border-gray-600 pb-1"
            style={{ fontSize: '14px', marginBottom: '6px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-gray-900 leading-relaxed text-justify" style={{ textAlign: 'justify', lineHeight: '1.5' }}>
            {summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-4" style={{ marginBottom: '12px' }}>
          <h2 className="text-base font-bold text-black mb-2 border-b border-gray-600 pb-1"
            style={{ fontSize: '14px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {experience.map((exp, index) => (
              <div key={index} className="page-break-avoid">
                <div className="flex justify-between items-start mb-1" style={{ marginBottom: '4px' }}>
                  <div className="flex-1">
                    <h3 className="font-semibold text-black" style={{ fontSize: '12px', fontWeight: '600' }}>
                      {exp.title}
                    </h3>
                    <p className="text-gray-900 font-medium" style={{ fontSize: '11px', fontWeight: '500' }}>
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-gray-800 text-sm ml-4 text-right"
                    style={{ fontSize: '10px', marginLeft: '16px', whiteSpace: 'nowrap' }}>
                    {formatDate(exp.start_date)} - {exp.current ? 'Present' : formatDate(exp.end_date)}
                  </div>
                </div>
                {exp.description && (
                  <div className="text-gray-900 leading-relaxed mt-1"
                    style={{ marginTop: '4px', lineHeight: '1.4', textAlign: 'justify' }}>
                    {exp.description.split('\n').map((line, i) => (
                      <p key={i} style={{ marginBottom: line.startsWith('•') ? '2px' : '4px' }}>
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4" style={{ marginBottom: '12px' }}>
          <h2 className="text-base font-bold text-black mb-2 border-b border-gray-600 pb-1"
            style={{ fontSize: '14px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            EDUCATION
          </h2>
          <div className="space-y-2" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {education.map((edu, index) => (
              <div key={index} className="page-break-avoid">
                <div className="flex justify-between items-start mb-1" style={{ marginBottom: '2px' }}>
                  <div className="flex-1">
                    <h3 className="font-semibold text-black" style={{ fontSize: '12px', fontWeight: '600' }}>
                      {edu.degree}
                    </h3>
                    <p className="text-gray-900" style={{ fontSize: '11px' }}>{edu.institution}</p>
                  </div>
                  <div className="text-gray-800 text-sm ml-4 text-right"
                    style={{ fontSize: '10px', marginLeft: '16px', whiteSpace: 'nowrap' }}>
                    {formatDate(edu.start_date)} - {edu.current ? 'Present' : formatDate(edu.end_date)}
                  </div>
                </div>
                {edu.gpa && (
                  <p className="text-gray-800 text-sm" style={{ fontSize: '10px' }}>GPA: {edu.gpa}</p>
                )}
                {edu.description && (
                  <p className="text-gray-900 text-sm mt-1" style={{ fontSize: '10px', marginTop: '2px' }}>
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-4" style={{ marginBottom: '12px' }}>
          <h2 className="text-base font-bold text-black mb-2 border-b border-gray-600 pb-1"
            style={{ fontSize: '14px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            SKILLS
          </h2>
          <div className="flex flex-wrap gap-1" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {skills.map((skill, index) => (
              <span key={index} className="px-2 py-1 bg-gray-200 text-gray-900 rounded text-xs"
                style={{
                  padding: '2px 6px',
                  backgroundColor: '#f3f4f6',
                  color: '#111827',
                  borderRadius: '3px',
                  fontSize: '10px'
                }}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-4" style={{ marginBottom: '12px' }}>
          <h2 className="text-base font-bold text-black mb-2 border-b border-gray-600 pb-1"
            style={{ fontSize: '14px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            PROJECTS
          </h2>
          <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {projects.map((project, index) => (
              <div key={index} className="page-break-avoid">
                <div className="flex justify-between items-start mb-1" style={{ marginBottom: '4px' }}>
                  <h3 className="font-semibold text-black" style={{ fontSize: '12px', fontWeight: '600' }}>
                    {project.title}
                  </h3>
                  <div className="flex gap-2 text-sm" style={{ display: 'flex', gap: '8px', fontSize: '10px' }}>
                    {project.link && (
                      <span className="text-blue-800">Live Demo</span>
                    )}
                    {project.github && (
                      <span className="text-blue-800">GitHub</span>
                    )}
                  </div>
                </div>
                <p className="text-gray-900 mb-1" style={{ marginBottom: '4px', textAlign: 'justify' }}>
                  {project.description}
                </p>
                {project.technologies && (
                  <p className="text-gray-800 text-sm" style={{ fontSize: '10px' }}>
                    <span className="font-medium">Technologies:</span> {project.technologies}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mb-4" style={{ marginBottom: '12px' }}>
          <h2 className="text-base font-bold text-black mb-2 border-b border-gray-600 pb-1"
            style={{ fontSize: '14px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            CERTIFICATIONS
          </h2>
          <ul className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {certifications.map((cert, index) => (
              <li key={index} className="text-gray-900" style={{ fontSize: '11px' }}>• {cert}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mb-4" style={{ marginBottom: '12px' }}>
          <h2 className="text-base font-bold text-black mb-2 border-b border-gray-600 pb-1"
            style={{ fontSize: '14px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            ACHIEVEMENTS
          </h2>
          <ul className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {achievements.map((achievement, index) => (
              <li key={index} className="text-gray-900" style={{ fontSize: '11px', lineHeight: '1.4' }}>
                • {achievement}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString + '-01');
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}
