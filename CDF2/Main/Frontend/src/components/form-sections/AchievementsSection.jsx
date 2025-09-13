import React, { useState } from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function AchievementsSection() {
  const { resumeData, dispatch } = useResume();
  const { achievements } = resumeData;
  const [newAchievement, setNewAchievement] = useState('');

  const addAchievement = () => {
    if (newAchievement.trim() && !achievements.includes(newAchievement.trim())) {
      dispatch({
        type: 'UPDATE_ACHIEVEMENTS',
        payload: [...achievements, newAchievement.trim()]
      });
      setNewAchievement('');
    }
  };

  const removeAchievement = (achievementToRemove) => {
    dispatch({
      type: 'UPDATE_ACHIEVEMENTS',
      payload: achievements.filter(achievement => achievement !== achievementToRemove)
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addAchievement();
    }
  };

  const achievementExamples = [
    "Increased sales revenue by 35% through implementation of new CRM system",
    "Led cross-functional team of 12 members to deliver project 2 weeks ahead of schedule",
    "Reduced customer support response time from 24 hours to 2 hours",
    "Published research paper in IEEE Journal with 50+ citations",
    "Won 'Employee of the Year' award for outstanding performance",
    "Improved application performance by 60% through code optimization",
    "Successfully managed $2M budget for digital transformation initiative",
    "Trained and mentored 15 junior developers across 3 different projects",
    "Achieved 99.9% uptime for critical production systems",
    "Secured $500K in funding for startup through investor pitch presentation"
  ];

  return (
    <div className="space-y-6">
      {/* Current Achievements */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Your Achievements
        </label>

        {achievements.length > 0 ? (
          <div className="space-y-3 mb-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="flex items-start justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-start">
                    <span className="text-blue-600 font-bold mr-2">•</span>
                    <span className="text-blue-800">{achievement}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeAchievement(achievement)}
                  className="text-blue-600 hover:text-blue-800 ml-2 flex-shrink-0"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm mb-4">No achievements added yet.</p>
        )}
      </div>

      {/* Add New Achievement */}
      <div>
        <label htmlFor="newAchievement" className="block text-sm font-medium text-gray-700 mb-2">
          Add Achievement
        </label>
        <div className="space-y-2">
          <textarea
            id="newAchievement"
            value={newAchievement}
            onChange={(e) => setNewAchievement(e.target.value)}
            onKeyPress={handleKeyPress}
            className="input-field h-20 resize-none"
            placeholder="e.g., Increased team productivity by 40% by implementing agile methodologies and automated testing frameworks"
          />
          <button
            onClick={addAchievement}
            disabled={!newAchievement.trim()}
            className="btn-primary flex items-center"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Achievement
          </button>
        </div>
      </div>

      {/* Achievement Examples */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Achievement Examples (Click to Use as Template)
        </label>
        <div className="space-y-2">
          {achievementExamples.map((example, index) => (
            <button
              key={index}
              onClick={() => setNewAchievement(example)}
              className="w-full text-left p-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg text-sm transition-colors"
            >
              <span className="text-gray-600 mr-2">•</span>
              {example}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-yellow-800 mb-2">🌟 Achievement Writing Tips:</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Use the CAR method: Challenge, Action, Result</li>
          <li>• Include specific numbers, percentages, and metrics</li>
          <li>• Start with strong action verbs (Achieved, Improved, Led, Created)</li>
          <li>• Focus on impact and outcomes, not just activities</li>
          <li>• Quantify whenever possible (time saved, money earned, efficiency gained)</li>
          <li>• Be specific about your role in team achievements</li>
        </ul>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-green-800 mb-2">💡 What to Include:</h4>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• Awards and recognitions</li>
          <li>• Performance improvements you delivered</li>
          <li>• Cost savings or revenue increases you generated</li>
          <li>• Problems you solved or processes you improved</li>
          <li>• Leadership roles and team achievements</li>
          <li>• Publications, patents, or speaking engagements</li>
        </ul>
      </div>
    </div>
  );
}
