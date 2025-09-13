import React from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function ProjectsSection() {
  const { resumeData, dispatch } = useResume();
  const { projects } = resumeData;

  const addProject = () => {
    dispatch({
      type: 'ADD_PROJECT',
      payload: {
        title: '',
        description: '',
        technologies: '',
        link: '',
        github: ''
      }
    });
  };

  const updateProject = (index, field, value) => {
    dispatch({
      type: 'UPDATE_PROJECT',
      index,
      payload: { [field]: value }
    });
  };

  const removeProject = (index) => {
    dispatch({
      type: 'REMOVE_PROJECT',
      index
    });
  };

  return (
    <div className="space-y-6">
      {projects.map((project, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-lg font-medium text-gray-900">
              Project {index + 1}
            </h4>
            {projects.length > 1 && (
              <button
                onClick={() => removeProject(index)}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Title *
              </label>
              <input
                type="text"
                value={project.title}
                onChange={(e) => updateProject(index, 'title', e.target.value)}
                className="input-field"
                placeholder="E-commerce Mobile App"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={project.description}
                onChange={(e) => updateProject(index, 'description', e.target.value)}
                className="input-field h-24 resize-none"
                placeholder="Developed a full-stack e-commerce mobile application with user authentication, product catalog, shopping cart, and payment integration. Implemented real-time notifications and admin dashboard for inventory management."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Technologies Used *
              </label>
              <input
                type="text"
                value={project.technologies}
                onChange={(e) => updateProject(index, 'technologies', e.target.value)}
                className="input-field"
                placeholder="React Native, Node.js, Express, MongoDB, Stripe API, Firebase"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                Separate technologies with commas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Live Demo URL (Optional)
                </label>
                <input
                  type="url"
                  value={project.link}
                  onChange={(e) => updateProject(index, 'link', e.target.value)}
                  className="input-field"
                  placeholder="https://myproject.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GitHub Repository (Optional)
                </label>
                <input
                  type="url"
                  value={project.github}
                  onChange={(e) => updateProject(index, 'github', e.target.value)}
                  className="input-field"
                  placeholder="https://github.com/username/project"
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addProject}
        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-primary-400 hover:text-primary-600 transition-colors flex items-center justify-center"
      >
        <PlusIcon className="h-5 w-5 mr-2" />
        Add Project
      </button>

      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-indigo-800 mb-2">🚀 Project Tips:</h4>
        <ul className="text-sm text-indigo-700 space-y-1">
          <li>• Choose 3-5 of your best projects that showcase relevant skills</li>
          <li>• Focus on projects that solve real problems or add value</li>
          <li>• Include both personal and professional projects</li>
          <li>• Highlight your role if it was a team project</li>
          <li>• Mention specific achievements, metrics, or challenges overcome</li>
          <li>• Make sure GitHub repos are clean and well-documented</li>
        </ul>
      </div>
    </div>
  );
}
