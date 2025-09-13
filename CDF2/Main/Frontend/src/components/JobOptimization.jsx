import React, { useState } from 'react';
import { useResume } from '../contexts/ResumeContext';
import { resumeAPI } from '../services/api';
import { toast } from 'react-hot-toast';
import { BriefcaseIcon, SparklesIcon, ChevronLeftIcon } from '@heroicons/react/24/outline';

export default function JobOptimization({ onBack }) {
  const [jobDescription, setJobDescription] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedResume, setOptimizedResume] = useState(null);
  const { resumeData, dispatch } = useResume();

  const handleOptimizeResume = async () => {
    if (!jobDescription.trim()) {
      toast.error('Please paste the job description');
      return;
    }

    try {
      setIsOptimizing(true);

      const response = await resumeAPI.optimizeForJob(resumeData, jobDescription);

      if (response.success) {
        setOptimizedResume(response.data);
        toast.success('Resume optimized for the job!');
      } else {
        toast.error(response.message || 'Failed to optimize resume');
      }
    } catch (error) {
      console.error('Optimization error:', error);
      toast.error('Failed to optimize resume. Please try again.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const applyOptimizations = () => {
    if (optimizedResume) {
      dispatch({ type: 'LOAD_RESUME', payload: optimizedResume });
      toast.success('Optimizations applied to your resume!');
      setOptimizedResume(null);
    }
  };

  const discardOptimizations = () => {
    setOptimizedResume(null);
    toast.info('Optimizations discarded');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
        >
          <ChevronLeftIcon className="h-5 w-5 mr-1" />
          Back to Preview
        </button>

        <div className="flex items-center mb-4">
          <BriefcaseIcon className="h-8 w-8 text-primary-600 mr-3" />
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Job Optimization</h2>
            <p className="text-lg text-gray-600">
              Optimize your resume for a specific job posting using AI
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Details</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name (Optional)
                </label>
                <input
                  type="text"
                  id="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Google, Microsoft, Startup Inc."
                />
              </div>

              <div>
                <label htmlFor="jobDescription" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Description *
                </label>
                <textarea
                  id="jobDescription"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="input-field h-64 resize-none"
                  placeholder="Paste the complete job description here. Include requirements, responsibilities, qualifications, and any other relevant details..."
                />
                <p className="text-sm text-gray-500 mt-2">
                  {jobDescription.length}/5000 characters
                </p>
              </div>

              <button
                onClick={handleOptimizeResume}
                disabled={isOptimizing || !jobDescription.trim()}
                className="w-full btn-primary flex items-center justify-center"
              >
                {isOptimizing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Optimizing Resume...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="h-5 w-5 mr-2" />
                    Optimize Resume
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="text-sm font-medium text-blue-800 mb-2">🤖 How AI Optimization Works:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Analyzes job requirements and matches them to your experience</li>
              <li>• Suggests relevant keywords to improve ATS compatibility</li>
              <li>• Reorders and emphasizes skills that match the role</li>
              <li>• Tailors your summary and experience descriptions</li>
              <li>• Provides suggestions for missing qualifications</li>
            </ul>
          </div>
        </div>

        {/* Results Section */}
        <div>
          {optimizedResume ? (
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Optimization Results</h3>

              <div className="space-y-6">
                {/* Summary Changes */}
                {optimizedResume.summary !== resumeData.summary && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">📝 Optimized Summary</h4>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-800 text-sm leading-relaxed">
                        {optimizedResume.summary}
                      </p>
                    </div>
                  </div>
                )}

                {/* Skills Changes */}
                {optimizedResume.skills.length !== resumeData.skills.length && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">🎯 Recommended Skills</h4>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex flex-wrap gap-2">
                        {optimizedResume.skills.filter(skill => !resumeData.skills.includes(skill)).map((skill, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-sm font-medium">
                            + {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                {optimizedResume.recommendations && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">💡 AI Recommendations</h4>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <ul className="text-yellow-800 text-sm space-y-2">
                        {optimizedResume.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start">
                            <span className="mr-2">•</span>
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={applyOptimizations}
                    className="flex-1 btn-primary"
                  >
                    Apply Changes
                  </button>
                  <button
                    onClick={discardOptimizations}
                    className="flex-1 btn-secondary"
                  >
                    Discard
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="text-center py-12">
                <BriefcaseIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Ready to Optimize
                </h3>
                <p className="text-gray-600">
                  Paste a job description and click "Optimize Resume" to get AI-powered suggestions
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6">
        <h4 className="text-lg font-medium text-purple-800 mb-4">🚀 Pro Tips for Job Optimization:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-purple-700">
          <div>
            <h5 className="font-medium mb-2">What to Include in Job Description:</h5>
            <ul className="space-y-1">
              <li>• Complete job requirements and qualifications</li>
              <li>• Key responsibilities and duties</li>
              <li>• Required technical skills and tools</li>
              <li>• Company culture and values (if mentioned)</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium mb-2">Best Practices:</h5>
            <ul className="space-y-1">
              <li>• Use the exact job title if applying</li>
              <li>• Include specific keywords from the posting</li>
              <li>• Review changes before applying them</li>
              <li>• Customize for each application</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
