import React, { useState } from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { resumeAPI } from '../../services/api';
import { toast } from 'react-hot-toast';
import { SparklesIcon } from '@heroicons/react/24/outline';

export default function SummarySection() {
  const { resumeData, dispatch } = useResume();
  const { summary } = resumeData;
  const [enhancing, setEnhancing] = useState(false);

  const handleChange = (value) => {
    dispatch({
      type: 'UPDATE_SUMMARY',
      payload: value
    });
  };

  const enhanceWithAI = async () => {
    if (!summary.trim()) {
      toast.error('Please write a summary first');
      return;
    }

    try {
      setEnhancing(true);
      const response = await resumeAPI.enhanceResume({
        ...resumeData,
        section: 'summary'
      });

      if (response.success) {
        handleChange(response.data.summary);
        toast.success('Summary enhanced with AI!');
      } else {
        toast.error('Failed to enhance summary');
      }
    } catch (error) {
      console.error('Enhancement error:', error);
      toast.error('Failed to enhance summary');
    } finally {
      setEnhancing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-4">
          <label htmlFor="summary" className="block text-sm font-medium text-gray-700">
            Professional Summary *
          </label>
          <button
            onClick={enhanceWithAI}
            disabled={enhancing || !summary.trim()}
            className="flex items-center text-sm bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-md hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <SparklesIcon className="h-4 w-4 mr-1" />
            {enhancing ? 'Enhancing...' : 'AI Enhance'}
          </button>
        </div>

        <textarea
          id="summary"
          value={summary}
          onChange={(e) => handleChange(e.target.value)}
          className="input-field h-32 resize-none"
          placeholder="Write a compelling professional summary that highlights your experience, skills, and career objectives. Focus on what makes you unique and valuable to potential employers."
          required
        />

        <div className="mt-2 text-sm text-gray-500">
          {summary.length}/500 characters recommended
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-green-800 mb-2">✨ Writing Tips:</h4>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• Start with your years of experience and key expertise</li>
          <li>• Mention 2-3 of your biggest achievements with numbers</li>
          <li>• Include relevant skills and technologies</li>
          <li>• End with your career goals or what you're seeking</li>
          <li>• Keep it concise: 3-5 sentences maximum</li>
        </ul>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-yellow-800 mb-2">📝 Example:</h4>
        <p className="text-sm text-yellow-700 italic">
          "Experienced Software Engineer with 5+ years developing scalable web applications.
          Led a team of 8 developers, increasing deployment frequency by 40% and reducing bugs by 30%.
          Expertise in React, Node.js, and cloud technologies. Seeking a Senior Developer role to drive
          technical innovation and mentor junior developers."
        </p>
      </div>
    </div>
  );
}
