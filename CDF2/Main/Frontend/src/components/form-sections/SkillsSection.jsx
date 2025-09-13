import React, { useState } from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

const skillCategories = [
  'Programming Languages',
  'Frameworks & Libraries',
  'Databases',
  'Tools & Technologies',
  'Cloud Platforms',
  'Soft Skills',
  'Languages'
];

const suggestedSkills = {
  'Programming Languages': ['JavaScript', 'Python', 'Java', 'C++', 'TypeScript', 'Go', 'Rust', 'PHP', 'Swift', 'Kotlin'],
  'Frameworks & Libraries': ['React', 'Angular', 'Vue.js', 'Node.js', 'Express', 'Django', 'Flask', 'Spring Boot', 'Laravel'],
  'Databases': ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle', 'Cassandra', 'DynamoDB'],
  'Tools & Technologies': ['Git', 'Docker', 'Kubernetes', 'Jenkins', 'Webpack', 'Babel', 'npm', 'Yarn', 'Linux'],
  'Cloud Platforms': ['AWS', 'Google Cloud', 'Azure', 'Heroku', 'Vercel', 'Netlify', 'DigitalOcean'],
  'Soft Skills': ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Project Management', 'Critical Thinking'],
  'Languages': ['English', 'Spanish', 'French', 'German', 'Mandarin', 'Japanese', 'Portuguese', 'Arabic']
};

export default function SkillsSection() {
  const { resumeData, dispatch } = useResume();
  const { skills } = resumeData;
  const [newSkill, setNewSkill] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Programming Languages');

  const addSkill = (skill) => {
    if (skill.trim() && !skills.includes(skill.trim())) {
      dispatch({
        type: 'UPDATE_SKILLS',
        payload: [...skills, skill.trim()]
      });
    }
    setNewSkill('');
  };

  const removeSkill = (skillToRemove) => {
    dispatch({
      type: 'UPDATE_SKILLS',
      payload: skills.filter(skill => skill !== skillToRemove)
    });
  };

  const addSuggestedSkill = (skill) => {
    addSkill(skill);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill(newSkill);
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Skills */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Your Skills
        </label>

        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-2 mb-4">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
              >
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="ml-2 hover:text-primary-600"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm mb-4">No skills added yet. Add skills below.</p>
        )}
      </div>

      {/* Add Custom Skill */}
      <div>
        <label htmlFor="newSkill" className="block text-sm font-medium text-gray-700 mb-2">
          Add Custom Skill
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            id="newSkill"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={handleKeyPress}
            className="input-field flex-1"
            placeholder="Enter a skill..."
          />
          <button
            onClick={() => addSkill(newSkill)}
            disabled={!newSkill.trim()}
            className="btn-primary flex items-center"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add
          </button>
        </div>
      </div>

      {/* Suggested Skills */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Suggested Skills by Category
        </label>

        {/* Category Selector */}
        <div className="mb-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field max-w-xs"
          >
            {skillCategories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Suggested Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {suggestedSkills[selectedCategory]?.map(skill => (
            <button
              key={skill}
              onClick={() => addSuggestedSkill(skill)}
              disabled={skills.includes(skill)}
              className={`text-left p-2 rounded-md text-sm transition-colors ${skills.includes(skill)
                  ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-50 hover:bg-primary-50 hover:text-primary-700 border border-gray-200 hover:border-primary-300'
                }`}
            >
              {skill}
              {skills.includes(skill) && (
                <span className="ml-1 text-green-600">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-purple-800 mb-2">🎯 Skills Strategy:</h4>
        <ul className="text-sm text-purple-700 space-y-1">
          <li>• Include 10-15 relevant skills for your target role</li>
          <li>• Mix technical (hard) skills with soft skills</li>
          <li>• Prioritize skills mentioned in job descriptions</li>
          <li>• Be honest - only list skills you can demonstrate</li>
          <li>• Consider skill levels: Beginner, Intermediate, Advanced, Expert</li>
        </ul>
      </div>
    </div>
  );
}
