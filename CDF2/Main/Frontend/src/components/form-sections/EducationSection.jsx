import React from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function EducationSection() {
  const { resumeData, dispatch } = useResume();
  const { education } = resumeData;

  const addEducation = () => {
    dispatch({
      type: 'ADD_EDUCATION',
      payload: {
        degree: '',
        institution: '',
        start_date: '',
        end_date: '',
        description: '',
        gpa: '',
        current: false
      }
    });
  };

  const updateEducation = (index, field, value) => {
    dispatch({
      type: 'UPDATE_EDUCATION',
      index,
      payload: { [field]: value }
    });
  };

  const removeEducation = (index) => {
    dispatch({
      type: 'REMOVE_EDUCATION',
      index
    });
  };

  if (education.length === 0) {
    addEducation();
  }

  return (
    <div className="space-y-6">
      {education.map((edu, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-lg font-medium text-gray-900">
              Education {index + 1}
            </h4>
            {education.length > 1 && (
              <button
                onClick={() => removeEducation(index)}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Degree/Certification *
              </label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                className="input-field"
                placeholder="Bachelor of Science in Computer Science"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Institution *
              </label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                className="input-field"
                placeholder="University of Technology"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="month"
                value={edu.start_date}
                onChange={(e) => updateEducation(index, 'start_date', e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  id={`current-edu-${index}`}
                  checked={edu.current}
                  onChange={(e) => {
                    updateEducation(index, 'current', e.target.checked);
                    if (e.target.checked) {
                      updateEducation(index, 'end_date', '');
                    }
                  }}
                  className="mr-2"
                />
                <label htmlFor={`current-edu-${index}`} className="text-sm font-medium text-gray-700">
                  Currently Studying
                </label>
              </div>
              {!edu.current && (
                <>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <input
                    type="month"
                    value={edu.end_date}
                    onChange={(e) => updateEducation(index, 'end_date', e.target.value)}
                    className="input-field"
                  />
                </>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GPA (Optional)
              </label>
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                className="input-field"
                placeholder="3.8/4.0"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={edu.description}
                onChange={(e) => updateEducation(index, 'description', e.target.value)}
                className="input-field h-24 resize-none"
                placeholder="Relevant coursework, honors, achievements, thesis topic, etc."
              />
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addEducation}
        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-primary-400 hover:text-primary-600 transition-colors flex items-center justify-center"
      >
        <PlusIcon className="h-5 w-5 mr-2" />
        Add Education
      </button>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-green-800 mb-2">📚 Education Tips:</h4>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• List your highest degree first</li>
          <li>• Include GPA only if it's 3.5 or higher</li>
          <li>• Mention relevant coursework, honors, or academic achievements</li>
          <li>• Include professional certifications and online courses</li>
          <li>• For recent graduates, education can go before experience</li>
        </ul>
      </div>
    </div>
  );
}
