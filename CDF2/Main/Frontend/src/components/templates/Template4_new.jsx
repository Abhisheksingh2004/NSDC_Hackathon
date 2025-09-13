import React from 'react';

export default function Template4({ data }) {
  const { contact, summary, experience, education, skills, projects, certifications, achievements } = data;

  return (
    <div className="w-full bg-white text-black font-sans"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '15mm',
        margin: '0 auto',
        fontFamily: 'Roboto, sans-serif',
        fontSize: '11px',
        lineHeight: '1.4'
      }}>

      {/* Header */}
      <header className="mb-4 page-break-avoid text-center"
        style={{ marginBottom: '16px', textAlign: 'center' }}>
        <h1 className="text-3xl font-bold text-black mb-2"
          style={{ fontSize: '26px', marginBottom: '8px' }}>
          {contact.name || 'Your Name'}
        </h1>
        <div className="flex flex-wrap justify-center gap-6 text-sm mb-2"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', fontSize: '11px', marginBottom: '8px' }}>
          {contact.email && <span className="flex items-center"><span className="mr-1">✉</span>{contact.email}</span>}
          {contact.phone && <span className="flex items-center"><span className="mr-1">📞</span>{contact.phone}</span>}
          {contact.location && <span className="flex items-center"><span className="mr-1">📍</span>{contact.location}</span>}
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', fontSize: '10px' }}>
          {contact.linkedin && <span className="text-blue-700">🔗 LinkedIn</span>}
          {contact.github && <span className="text-blue-700">💻 GitHub</span>}
          {contact.website && <span className="text-blue-700">🌐 Portfolio</span>}
        </div>
        <div className="w-24 h-1 bg-blue-600 mx-auto mt-3"
          style={{ width: '60px', height: '3px', backgroundColor: '#2563eb', margin: '12px auto 0 auto' }}></div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-4 page-break-avoid" style={{ marginBottom: '16px' }}>
          <div className="text-center mb-3" style={{ textAlign: 'center', marginBottom: '10px' }}>
            <h2 className="text-lg font-bold text-black inline-block px-4 py-1 bg-blue-100 rounded-full"
              style={{ fontSize: '14px', display: 'inline-block', padding: '4px 16px', backgroundColor: '#dbeafe', borderRadius: '20px' }}>
              💼 PROFESSIONAL SUMMARY
            </h2>
          </div>
          <p className="text-gray-900 leading-relaxed text-justify max-w-4xl mx-auto"
            style={{ textAlign: 'justify', lineHeight: '1.5', maxWidth: '100%', margin: '0 auto' }}>
            {summary}
          </p>
        </section>
      )}

      {/* Timeline Experience */}
      {experience.length > 0 && (
        <section className="mb-4" style={{ marginBottom: '16px' }}>
          <div className="text-center mb-4" style={{ textAlign: 'center', marginBottom: '12px' }}>
            <h2 className="text-lg font-bold text-black inline-block px-4 py-1 bg-green-100 rounded-full"
              style={{ fontSize: '14px', display: 'inline-block', padding: '4px 16px', backgroundColor: '#dcfce7', borderRadius: '20px' }}>
              🚀 PROFESSIONAL JOURNEY
            </h2>
          </div>

          <div className="relative" style={{ position: 'relative' }}>
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-blue-300 h-full"
              style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: '2px', backgroundColor: '#93c5fd', height: '100%' }}></div>

            <div className="space-y-6" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {experience.map((exp, index) => (
                <div key={index} className={`flex items-center page-break-avoid ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  style={{ display: 'flex', alignItems: 'center', flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>

                  {/* Content Card */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}
                    style={{ width: '45%', [index % 2 === 0 ? 'paddingRight' : 'paddingLeft']: '20px' }}>
                    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
                      style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                      <div className="flex justify-between items-start mb-2" style={{ marginBottom: '6px' }}>
                        <div className="flex-1">
                          <h3 className="font-bold text-black text-sm" style={{ fontSize: '12px', fontWeight: '700' }}>
                            {exp.title}
                          </h3>
                          <p className="text-blue-700 font-semibold text-sm" style={{ fontSize: '11px', fontWeight: '600', color: '#1d4ed8' }}>
                            {exp.company}
                          </p>
                        </div>
                      </div>
                      <div className="text-gray-600 text-xs mb-2 bg-gray-50 px-2 py-1 rounded"
                        style={{ fontSize: '10px', marginBottom: '6px', backgroundColor: '#f9fafb', padding: '2px 6px', borderRadius: '4px' }}>
                        {formatDate(exp.start_date)} - {exp.current ? 'Present' : formatDate(exp.end_date)}
                      </div>
                      {exp.description && (
                        <div className="text-gray-900 leading-relaxed text-xs"
                          style={{ lineHeight: '1.4', textAlign: 'justify', fontSize: '10px' }}>
                          {exp.description.split('\n').slice(0, 3).map((line, i) => (
                            <p key={i} style={{ marginBottom: '3px' }}>
                              {line}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="w-2/12 flex justify-center" style={{ width: '10%', display: 'flex', justifyContent: 'center' }}>
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-md relative z-10"
                      style={{ width: '12px', height: '12px', backgroundColor: '#2563eb', borderRadius: '50%', border: '3px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.2)', position: 'relative', zIndex: 10 }}>
                    </div>
                  </div>

                  {/* Date Side */}
                  <div className="w-5/12" style={{ width: '45%' }}>
                    {index % 2 !== 0 && (
                      <div className="text-right pr-8" style={{ textAlign: 'right', paddingRight: '20px' }}>
                        <div className="inline-block bg-blue-100 px-3 py-1 rounded-full text-xs font-medium text-blue-800"
                          style={{ display: 'inline-block', backgroundColor: '#dbeafe', padding: '4px 12px', borderRadius: '20px', fontSize: '10px', fontWeight: '500', color: '#1e40af' }}>
                          Experience #{experience.length - index}
                        </div>
                      </div>
                    )}
                    {index % 2 === 0 && (
                      <div className="text-left pl-8" style={{ textAlign: 'left', paddingLeft: '20px' }}>
                        <div className="inline-block bg-blue-100 px-3 py-1 rounded-full text-xs font-medium text-blue-800"
                          style={{ display: 'inline-block', backgroundColor: '#dbeafe', padding: '4px 12px', borderRadius: '20px', fontSize: '10px', fontWeight: '500', color: '#1e40af' }}>
                          Experience #{experience.length - index}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Grid Layout for Remaining Sections */}
      <div className="grid grid-cols-2 gap-6 mt-6" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>

        {/* Left Column */}
        <div>
          {/* Skills */}
          {skills.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <div className="text-center mb-3" style={{ textAlign: 'center', marginBottom: '8px' }}>
                <h2 className="text-sm font-bold text-black inline-block px-3 py-1 bg-orange-100 rounded-full"
                  style={{ fontSize: '12px', display: 'inline-block', padding: '3px 12px', backgroundColor: '#fed7aa', borderRadius: '20px' }}>
                  ⚡ SKILLS
                </h2>
              </div>
              <div className="flex flex-wrap gap-2 justify-center" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                {skills.map((skill, index) => (
                  <span key={index} className="bg-orange-50 text-orange-800 px-2 py-1 rounded-md text-xs font-medium border border-orange-200"
                    style={{
                      backgroundColor: '#fff7ed',
                      color: '#9a3412',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '10px',
                      fontWeight: '500',
                      border: '1px solid #fed7aa'
                    }}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <div className="text-center mb-3" style={{ textAlign: 'center', marginBottom: '8px' }}>
                <h2 className="text-sm font-bold text-black inline-block px-3 py-1 bg-green-100 rounded-full"
                  style={{ fontSize: '12px', display: 'inline-block', padding: '3px 12px', backgroundColor: '#dcfce7', borderRadius: '20px' }}>
                  🛠️ PROJECTS
                </h2>
              </div>
              <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {projects.slice(0, 2).map((project, index) => (
                  <div key={index} className="page-break-avoid bg-green-50 p-2 rounded border border-green-200"
                    style={{ backgroundColor: '#f0fdf4', padding: '8px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
                    <h3 className="font-semibold text-black text-xs mb-1" style={{ fontSize: '11px', fontWeight: '600', marginBottom: '3px' }}>
                      {project.title}
                    </h3>
                    <p className="text-gray-900 text-xs leading-tight" style={{ fontSize: '10px', lineHeight: '1.3' }}>
                      {project.description.substring(0, 80)}...
                    </p>
                    {project.technologies && (
                      <p className="text-green-700 text-xs mt-1" style={{ fontSize: '9px', marginTop: '3px', color: '#047857' }}>
                        <span className="font-medium">Tech:</span> {project.technologies.split(',').slice(0, 3).join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div>
          {/* Education */}
          {education.length > 0 && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <div className="text-center mb-3" style={{ textAlign: 'center', marginBottom: '8px' }}>
                <h2 className="text-sm font-bold text-black inline-block px-3 py-1 bg-blue-100 rounded-full"
                  style={{ fontSize: '12px', display: 'inline-block', padding: '3px 12px', backgroundColor: '#dbeafe', borderRadius: '20px' }}>
                  🎓 EDUCATION
                </h2>
              </div>
              <div className="space-y-2" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {education.map((edu, index) => (
                  <div key={index} className="page-break-avoid bg-blue-50 p-2 rounded border border-blue-200"
                    style={{ backgroundColor: '#eff6ff', padding: '8px', borderRadius: '6px', border: '1px solid #bfdbfe' }}>
                    <h3 className="font-semibold text-black text-xs" style={{ fontSize: '11px', fontWeight: '600' }}>
                      {edu.degree}
                    </h3>
                    <p className="text-blue-700 text-xs" style={{ fontSize: '10px', color: '#1d4ed8' }}>
                      {edu.institution}
                    </p>
                    <p className="text-gray-600 text-xs" style={{ fontSize: '9px' }}>
                      {formatDate(edu.start_date)} - {edu.current ? 'Present' : formatDate(edu.end_date)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications & Achievements */}
          {(certifications.length > 0 || achievements.length > 0) && (
            <section className="mb-4" style={{ marginBottom: '14px' }}>
              <div className="text-center mb-3" style={{ textAlign: 'center', marginBottom: '8px' }}>
                <h2 className="text-sm font-bold text-black inline-block px-3 py-1 bg-purple-100 rounded-full"
                  style={{ fontSize: '12px', display: 'inline-block', padding: '3px 12px', backgroundColor: '#e9d5ff', borderRadius: '20px' }}>
                  🏆 ACHIEVEMENTS
                </h2>
              </div>

              {certifications.length > 0 && (
                <div className="mb-3" style={{ marginBottom: '8px' }}>
                  <h3 className="text-xs font-semibold text-purple-700 mb-1" style={{ fontSize: '10px', fontWeight: '600', color: '#7c3aed', marginBottom: '4px' }}>
                    Certifications:
                  </h3>
                  <ul className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {certifications.slice(0, 2).map((cert, index) => (
                      <li key={index} className="text-gray-900 text-xs bg-purple-50 px-2 py-1 rounded"
                        style={{ fontSize: '9px', backgroundColor: '#faf5ff', padding: '2px 6px', borderRadius: '4px' }}>
                        🎖️ {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {achievements.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-purple-700 mb-1" style={{ fontSize: '10px', fontWeight: '600', color: '#7c3aed', marginBottom: '4px' }}>
                    Key Achievements:
                  </h3>
                  <ul className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {achievements.slice(0, 2).map((achievement, index) => (
                      <li key={index} className="text-gray-900 text-xs bg-purple-50 px-2 py-1 rounded"
                        style={{ fontSize: '9px', backgroundColor: '#faf5ff', padding: '2px 6px', borderRadius: '4px', lineHeight: '1.2' }}>
                        ⭐ {achievement.substring(0, 60)}...
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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
