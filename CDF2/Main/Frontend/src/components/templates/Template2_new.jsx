import React from 'react';

export default function Template2({ data }) {
  const { contact, summary, experience, education, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-black font-sans"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '0',
        margin: '0 auto',
        fontFamily: 'Arial, sans-serif',
        fontSize: '11px',
        lineHeight: '1.4',
        display: 'flex'
      }}>

      {/* Left Sidebar - 35% width */}
      <div className="bg-gray-100 p-4"
        style={{
          width: '35%',
          backgroundColor: '#f8fafc',
          padding: '15mm 10mm',
          borderRight: '1px solid #e2e8f0'
        }}>

        {/* Contact Info */}
        <div className="mb-4" style={{ marginBottom: '12px' }}>
          <h2 className="text-sm font-bold text-black mb-2 border-b border-gray-400 pb-1"
            style={{ fontSize: '12px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
            CONTACT
          </h2>
          <div className="space-y-2 text-xs" style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '10px' }}>
            {contact.email && (
              <div>
                <span className="font-medium">Email:</span>
                <br />
                <span className="text-gray-800">{contact.email}</span>
              </div>
            )}
            {contact.phone && (
              <div>
                <span className="font-medium">Phone:</span>
                <br />
                <span className="text-gray-800">{contact.phone}</span>
              </div>
            )}
            {contact.location && (
              <div>
                <span className="font-medium">Location:</span>
                <br />
                <span className="text-gray-800">{contact.location}</span>
              </div>
            )}
            {contact.linkedin && (
              <div>
                <span className="font-medium">LinkedIn:</span>
                <br />
                <span className="text-blue-800" style={{ wordBreak: 'break-all' }}>
                  {contact.linkedin}
                </span>
              </div>
            )}
            {contact.github && (
              <div>
                <span className="font-medium">GitHub:</span>
                <br />
                <span className="text-blue-800" style={{ wordBreak: 'break-all' }}>
                  {contact.github}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-4" style={{ marginBottom: '12px' }}>
            <h2 className="text-sm font-bold text-black mb-2 border-b border-gray-400 pb-1"
              style={{ fontSize: '12px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
              SKILLS
            </h2>
            <div className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              {skills.map((skill, index) => (
                <div key={index} className="text-xs text-gray-900 bg-white px-2 py-1 rounded"
                  style={{
                    fontSize: '10px',
                    backgroundColor: '#ffffff',
                    padding: '2px 6px',
                    borderRadius: '3px',
                    border: '1px solid #e2e8f0'
                  }}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-4" style={{ marginBottom: '12px' }}>
            <h2 className="text-sm font-bold text-black mb-2 border-b border-gray-400 pb-1"
              style={{ fontSize: '12px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
              EDUCATION
            </h2>
            <div className="space-y-2" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {education.map((edu, index) => (
                <div key={index} className="page-break-avoid">
                  <h3 className="font-semibold text-black text-xs" style={{ fontSize: '11px', fontWeight: '600' }}>
                    {edu.degree}
                  </h3>
                  <p className="text-gray-900 text-xs" style={{ fontSize: '10px' }}>{edu.institution}</p>
                  <p className="text-gray-800 text-xs" style={{ fontSize: '9px' }}>
                    {formatDate(edu.start_date)} - {edu.current ? 'Present' : formatDate(edu.end_date)}
                  </p>
                  {edu.gpa && (
                    <p className="text-gray-800 text-xs" style={{ fontSize: '9px' }}>GPA: {edu.gpa}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="mb-4" style={{ marginBottom: '12px' }}>
            <h2 className="text-sm font-bold text-black mb-2 border-b border-gray-400 pb-1"
              style={{ fontSize: '12px', marginBottom: '8px', paddingBottom: '2px', borderBottomWidth: '1px' }}>
              CERTIFICATIONS
            </h2>
            <ul className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {certifications.map((cert, index) => (
                <li key={index} className="text-gray-900 text-xs" style={{ fontSize: '10px' }}>
                  • {cert}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Right Main Content - 65% width */}
      <div className="flex-1 p-4" style={{ padding: '15mm 15mm 15mm 10mm' }}>

        {/* Header */}
        <header className="mb-4 page-break-avoid" style={{ marginBottom: '12px' }}>
          <h1 className="text-2xl font-bold text-black mb-1" style={{ fontSize: '24px', marginBottom: '4px' }}>
            {contact.name || 'Your Name'}
          </h1>
          <p className="text-gray-800 text-sm" style={{ fontSize: '11px' }}>
            Professional Profile
          </p>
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
            <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {experience.map((exp, index) => (
                <div key={index} className="page-break-avoid">
                  <div className="mb-1" style={{ marginBottom: '4px' }}>
                    <h3 className="font-semibold text-black text-sm" style={{ fontSize: '13px', fontWeight: '600' }}>
                      {exp.title}
                    </h3>
                    <div className="flex justify-between items-center">
                      <p className="text-gray-900 font-medium text-sm" style={{ fontSize: '11px', fontWeight: '500' }}>
                        {exp.company}
                      </p>
                      <p className="text-gray-800 text-xs" style={{ fontSize: '10px' }}>
                        {formatDate(exp.start_date)} - {exp.current ? 'Present' : formatDate(exp.end_date)}
                      </p>
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-gray-900 leading-relaxed"
                      style={{ lineHeight: '1.4', textAlign: 'justify', fontSize: '11px' }}>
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
                  <h3 className="font-semibold text-black text-sm" style={{ fontSize: '12px', fontWeight: '600' }}>
                    {project.title}
                  </h3>
                  <p className="text-gray-900 mb-1 text-sm" style={{ marginBottom: '4px', textAlign: 'justify', fontSize: '11px' }}>
                    {project.description}
                  </p>
                  {project.technologies && (
                    <p className="text-gray-800 text-xs" style={{ fontSize: '10px' }}>
                      <span className="font-medium">Technologies:</span> {project.technologies}
                    </p>
                  )}
                  {(project.link || project.github) && (
                    <div className="flex gap-2 text-xs mt-1" style={{ display: 'flex', gap: '8px', fontSize: '10px', marginTop: '2px' }}>
                      {project.link && <span className="text-blue-800">Live Demo</span>}
                      {project.github && <span className="text-blue-800">GitHub</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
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
                <li key={index} className="text-gray-900 text-sm" style={{ fontSize: '11px', lineHeight: '1.4' }}>
                  • {achievement}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString + '-01');
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}
