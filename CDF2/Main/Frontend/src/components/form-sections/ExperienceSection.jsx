import React from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function ExperienceSection() {
  const { resumeData, dispatch } = useResume();
  const { experience } = resumeData;

  const addExperience = () => {
    dispatch({
      type: 'ADD_EXPERIENCE',
      payload: {
        title: '',
        company: '',
        start_date: '',
        end_date: '',
        description: '',
        current: false
      }
    });
  };

  const updateExperience = (index, field, value) => {
    dispatch({
      type: 'UPDATE_EXPERIENCE',
      index,
      payload: { [field]: value }
    });
  };

  const removeExperience = (index) => {
    dispatch({
      type: 'REMOVE_EXPERIENCE',
      index
    });
  };

  return (
    <div className="space-y-6">
      {experience.map((exp, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-lg font-medium text-gray-900">
              Experience {index + 1}
            </h4>
            {experience.length > 1 && (
              <button
                onClick={() => removeExperience(index)}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Title *
              </label>
              <input
                type="text"
                value={exp.title}
                onChange={(e) => updateExperience(index, 'title', e.target.value)}
                className="input-field"
                placeholder="Software Engineer"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company *
              </label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                className="input-field"
                placeholder="Tech Company Inc."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date *
              </label>
              <input
                type="month"
                value={exp.start_date}
                onChange={(e) => updateExperience(index, 'start_date', e.target.value)}
                className="input-field"
                required
              />
            </div>

            <div>
              <div className="flex items-center mb-2">
                <input
                  type="checkbox"
                  id={`current-${index}`}
                  checked={exp.current}
                  onChange={(e) => {
                    updateExperience(index, 'current', e.target.checked);
                    if (e.target.checked) {
                      updateExperience(index, 'end_date', '');
                    }
                  }}
                  className="mr-2"
                />
                <label htmlFor={`current-${index}`} className="text-sm font-medium text-gray-700">
                  Current Position
                </label>
              </div>
              {!exp.current && (
                <>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <input
                    type="month"
                    value={exp.end_date}
                    onChange={(e) => updateExperience(index, 'end_date', e.target.value)}
                    className="input-field"
                  />
                </>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={exp.description}
                onChange={(e) => updateExperience(index, 'description', e.target.value)}
                className="input-field h-32 resize-none"
                placeholder="• Developed and maintained web applications using React and Node.js
• Led a team of 3 developers, improving project delivery time by 25%
• Implemented CI/CD pipelines, reducing deployment time from 2 hours to 15 minutes"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Use bullet points to describe your achievements and responsibilities. Include numbers and metrics when possible.
              </p>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addExperience}
        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-primary-400 hover:text-primary-600 transition-colors flex items-center justify-center"
      >
        <PlusIcon className="h-5 w-5 mr-2" />
        Add Experience
      </button>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-800 mb-2">💡 Pro Tips:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Start each bullet point with an action verb (Developed, Led, Implemented, etc.)</li>
          <li>• Include specific metrics and numbers whenever possible</li>
          <li>• Focus on achievements and impact, not just job duties</li>
          <li>• Use the STAR method: Situation, Task, Action, Result</li>
          <li>• List experiences in reverse chronological order</li>
        </ul>
      </div>
    </div>
  );
}
