import React from 'react';

export default function Template3({ data }) {
  const { contact, summary, experience, education, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-black font-sans"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '15mm',
        margin: '0 auto',
        fontFamily: 'Georgia, serif',
        fontSize: '11px',
        lineHeight: '1.4'
      }}>

      {/* Header with Creative Design */}
      <header className="mb-4 page-break-avoid"
        style={{
          marginBottom: '16px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '20px',
          borderRadius: '8px',
          margin: '-15mm -15mm 16px -15mm'
        }}>
        <h1 className="text-3xl font-bold mb-2" style={{ fontSize: '28px', marginBottom: '8px', textAlign: 'center' }}>
          {contact.name || 'Your Name'}
        </h1>
        <div className="text-center mb-3" style={{ textAlign: 'center', marginBottom: '12px' }}>
          <div className="flex flex-wrap justify-center gap-4 text-sm"
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', fontSize: '12px' }}>
            {contact.email && <span>📧 {contact.email}</span>}
            {contact.phone && <span>📱 {contact.phone}</span>}
            {contact.location && <span>📍 {contact.location}</span>}
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm mt-2"
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', fontSize: '11px', marginTop: '8px' }}>
            {contact.linkedin && <span>🔗 LinkedIn</span>}
            {contact.github && <span>💻 GitHub</span>}
            {contact.website && <span>🌐 Portfolio</span>}
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-4 page-break-avoid" style={{ marginBottom: '14px' }}>
          <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500"
            style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', borderLeft: '4px solid #3b82f6' }}>
            <h2 className="text-lg font-bold text-black mb-2 flex items-center"
              style={{ fontSize: '16px', marginBottom: '8px', display: 'flex', alignItems: 'center' }}>
              <span className="mr-2">💼</span> PROFESSIONAL SUMMARY
            </h2>
            <p className="text-gray-900 leading-relaxed text-justify italic"
              style={{ textAlign: 'justify', lineHeight: '1.5', fontStyle: 'italic' }}>
              {summary}
            </p>
          </div>
        </section>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-3 gap-6" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>

        {/* Left Column - Main Content */}
        <div>
          {/* Experience */}
          {experience.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <h2 className="text-lg font-bold text-black mb-3 flex items-center border-b-2 border-purple-500 pb-1"
                style={{ fontSize: '16px', marginBottom: '10px', display: 'flex', alignItems: 'center', borderBottom: '2px solid #8b5cf6', paddingBottom: '4px' }}>
                <span className="mr-2">🚀</span> PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-4" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {experience.map((exp, index) => (
                  <div key={index} className="page-break-avoid relative pl-6"
                    style={{ position: 'relative', paddingLeft: '20px' }}>
                    <div className="absolute left-0 top-2 w-3 h-3 bg-purple-500 rounded-full"
                      style={{ position: 'absolute', left: '0', top: '8px', width: '8px', height: '8px', backgroundColor: '#8b5cf6', borderRadius: '50%' }}></div>
                    <div className="border-l-2 border-purple-200 pl-4 pb-4"
                      style={{ borderLeft: '2px solid #e9d5ff', paddingLeft: '12px', paddingBottom: '12px' }}>
                      <div className="mb-1" style={{ marginBottom: '4px' }}>
                        <h3 className="font-bold text-black text-sm" style={{ fontSize: '13px', fontWeight: '700' }}>
                          {exp.title}
                        </h3>
                        <div className="flex justify-between items-center">
                          <p className="text-purple-700 font-semibold text-sm" style={{ fontSize: '12px', fontWeight: '600', color: '#7c3aed' }}>
                            {exp.company}
                          </p>
                          <p className="text-gray-600 text-xs bg-gray-100 px-2 py-1 rounded"
                            style={{ fontSize: '10px', backgroundColor: '#f3f4f6', padding: '2px 6px', borderRadius: '4px' }}>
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
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <h2 className="text-lg font-bold text-black mb-3 flex items-center border-b-2 border-green-500 pb-1"
                style={{ fontSize: '16px', marginBottom: '10px', display: 'flex', alignItems: 'center', borderBottom: '2px solid #10b981', paddingBottom: '4px' }}>
                <span className="mr-2">🛠️</span> PROJECTS
              </h2>
              <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {projects.map((project, index) => (
                  <div key={index} className="page-break-avoid bg-green-50 p-3 rounded-lg border border-green-200"
                    style={{ backgroundColor: '#f0fdf4', padding: '10px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
                    <h3 className="font-bold text-black text-sm mb-1" style={{ fontSize: '12px', fontWeight: '700', marginBottom: '4px' }}>
                      {project.title}
                    </h3>
                    <p className="text-gray-900 mb-2 text-sm" style={{ marginBottom: '6px', textAlign: 'justify', fontSize: '11px' }}>
                      {project.description}
                    </p>
                    {project.technologies && (
                      <p className="text-green-700 text-xs mb-1" style={{ fontSize: '10px', marginBottom: '4px', color: '#047857' }}>
                        <span className="font-medium">🔧 Technologies:</span> {project.technologies}
                      </p>
                    )}
                    {(project.link || project.github) && (
                      <div className="flex gap-2 text-xs" style={{ display: 'flex', gap: '8px', fontSize: '10px' }}>
                        {project.link && <span className="text-blue-700 bg-blue-100 px-2 py-1 rounded" style={{ backgroundColor: '#dbeafe', color: '#1d4ed8', padding: '2px 6px', borderRadius: '3px' }}>🌐 Live</span>}
                        {project.github && <span className="text-gray-700 bg-gray-100 px-2 py-1 rounded" style={{ backgroundColor: '#f3f4f6', color: '#374151', padding: '2px 6px', borderRadius: '3px' }}>💻 Code</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div>
          {/* Skills */}
          {skills.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <h2 className="text-lg font-bold text-black mb-3 flex items-center border-b-2 border-orange-500 pb-1"
                style={{ fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', borderBottom: '2px solid #f97316', paddingBottom: '4px' }}>
                <span className="mr-2">⚡</span> SKILLS
              </h2>
              <div className="space-y-2" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {skills.map((skill, index) => (
                  <div key={index} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-center text-xs font-medium"
                    style={{
                      backgroundColor: '#fed7aa',
                      color: '#9a3412',
                      padding: '4px 8px',
                      borderRadius: '20px',
                      textAlign: 'center',
                      fontSize: '10px',
                      fontWeight: '500'
                    }}>
                    {skill}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <h2 className="text-lg font-bold text-black mb-3 flex items-center border-b-2 border-blue-500 pb-1"
                style={{ fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', borderBottom: '2px solid #3b82f6', paddingBottom: '4px' }}>
                <span className="mr-2">🎓</span> EDUCATION
              </h2>
              <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {education.map((edu, index) => (
                  <div key={index} className="page-break-avoid bg-blue-50 p-3 rounded-lg border border-blue-200"
                    style={{ backgroundColor: '#eff6ff', padding: '8px', borderRadius: '6px', border: '1px solid #bfdbfe' }}>
                    <h3 className="font-bold text-black text-xs" style={{ fontSize: '11px', fontWeight: '700' }}>
                      {edu.degree}
                    </h3>
                    <p className="text-blue-700 text-xs font-medium" style={{ fontSize: '10px', fontWeight: '500', color: '#1d4ed8' }}>
                      {edu.institution}
                    </p>
                    <p className="text-gray-600 text-xs" style={{ fontSize: '9px' }}>
                      {formatDate(edu.start_date)} - {edu.current ? 'Present' : formatDate(edu.end_date)}
                    </p>
                    {edu.gpa && (
                      <p className="text-gray-600 text-xs" style={{ fontSize: '9px' }}>GPA: {edu.gpa}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <h2 className="text-lg font-bold text-black mb-3 flex items-center border-b-2 border-red-500 pb-1"
                style={{ fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', borderBottom: '2px solid #ef4444', paddingBottom: '4px' }}>
                <span className="mr-2">🏆</span> CERTIFICATIONS
              </h2>
              <ul className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {certifications.map((cert, index) => (
                  <li key={index} className="text-gray-900 text-xs bg-red-50 p-2 rounded border-l-2 border-red-300"
                    style={{ fontSize: '10px', backgroundColor: '#fef2f2', padding: '6px', borderRadius: '4px', borderLeft: '2px solid #fca5a5' }}>
                    🎖️ {cert}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Achievements */}
          {achievements.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <h2 className="text-lg font-bold text-black mb-3 flex items-center border-b-2 border-yellow-500 pb-1"
                style={{ fontSize: '14px', marginBottom: '8px', display: 'flex', alignItems: 'center', borderBottom: '2px solid #eab308', paddingBottom: '4px' }}>
                <span className="mr-2">🌟</span> ACHIEVEMENTS
              </h2>
              <ul className="space-y-2" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {achievements.map((achievement, index) => (
                  <li key={index} className="text-gray-900 text-xs bg-yellow-50 p-2 rounded border-l-2 border-yellow-300"
                    style={{ fontSize: '10px', backgroundColor: '#fefce8', padding: '6px', borderRadius: '4px', borderLeft: '2px solid #fcd34d', lineHeight: '1.3' }}>
                    ⭐ {achievement}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString + '-01');
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}
