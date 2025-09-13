import React, { useState } from 'react';
import { useResume } from '../contexts/ResumeContext';
import { resumeAPI } from '../services/api';
import { toast } from 'react-hot-toast';
import { ChatBubbleLeftRightIcon, SparklesIcon, ChevronLeftIcon, DocumentArrowDownIcon } from '@heroicons/react/24/outline';

export default function CoverLetterGenerator({ onBack }) {
  const [jobDescription, setJobDescription] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [position, setPosition] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const { resumeData } = useResume();

  const handleGenerateCoverLetter = async () => {
    if (!jobDescription.trim() || !companyName.trim() || !position.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setIsGenerating(true);

      const response = await resumeAPI.generateCoverLetter(
        resumeData,
        jobDescription,
        companyName,
        position
      );

      if (response.success) {
        setCoverLetter(response.data.coverLetter);
        setIsEditing(false);
        toast.success('Cover letter generated successfully!');
      } else {
        toast.error(response.message || 'Failed to generate cover letter');
      }
    } catch (error) {
      console.error('Cover letter generation error:', error);
      toast.error('Failed to generate cover letter. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadCoverLetter = () => {
    if (!coverLetter) return;

    const element = document.createElement('a');
    const file = new Blob([coverLetter], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Cover_Letter_${companyName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    toast.success('Cover letter downloaded!');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(coverLetter);
    toast.success('Cover letter copied to clipboard!');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
        >
          <ChevronLeftIcon className="h-5 w-5 mr-1" />
          Back to Job Optimization
        </button>

        <div className="flex items-center mb-4">
          <ChatBubbleLeftRightIcon className="h-8 w-8 text-primary-600 mr-3" />
          <div>
            <h2 className="text-3xl font-bold text-gray-900">AI Cover Letter Generator</h2>
            <p className="text-lg text-gray-600">
              Generate a personalized cover letter that matches your resume and the job
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Information</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-2">
                  Position Title *
                </label>
                <input
                  type="text"
                  id="position"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Senior Software Engineer"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  id="company"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="input-field"
                  placeholder="e.g., Google"
                />
              </div>

              <div>
                <label htmlFor="jobDesc" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Description *
                </label>
                <textarea
                  id="jobDesc"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="input-field h-48 resize-none"
                  placeholder="Paste the job description here. Include key requirements, responsibilities, and company information..."
                />
                <p className="text-sm text-gray-500 mt-2">
                  {jobDescription.length}/3000 characters
                </p>
              </div>

              <button
                onClick={handleGenerateCoverLetter}
                disabled={isGenerating || !jobDescription.trim() || !companyName.trim() || !position.trim()}
                className="w-full btn-primary flex items-center justify-center"
              >
                {isGenerating ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating Cover Letter...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="h-5 w-5 mr-2" />
                    Generate Cover Letter
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="text-sm font-medium text-green-800 mb-2">✨ AI Cover Letter Features:</h4>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Personalized content based on your resume</li>
              <li>• Matches job requirements and company culture</li>
              <li>• Professional tone and structure</li>
              <li>• Highlights relevant experience and skills</li>
              <li>• Includes compelling opening and closing</li>
              <li>• ATS-friendly formatting</li>
            </ul>
          </div>
        </div>

        {/* Cover Letter Display */}
        <div>
          {coverLetter ? (
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Generated Cover Letter</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="btn-secondary text-sm"
                  >
                    {isEditing ? 'Preview' : 'Edit'}
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="btn-secondary text-sm"
                  >
                    Copy
                  </button>
                  <button
                    onClick={handleDownloadCoverLetter}
                    className="btn-primary text-sm flex items-center"
                  >
                    <DocumentArrowDownIcon className="h-4 w-4 mr-1" />
                    Download
                  </button>
                </div>
              </div>

              {isEditing ? (
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  className="input-field h-96 resize-none font-mono text-sm"
                />
              ) : (
                <div className="bg-white border border-gray-200 rounded-lg p-6 h-96 overflow-y-auto">
                  <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                    {coverLetter}
                  </div>
                </div>
              )}

              <div className="mt-4 text-sm text-gray-500">
                Word count: {coverLetter.split(/\s+/).length} words
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="text-center py-12">
                <ChatBubbleLeftRightIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Ready to Generate
                </h3>
                <p className="text-gray-600">
                  Fill in the job details and click "Generate Cover Letter" to create a personalized cover letter
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <h4 className="text-lg font-medium text-blue-800 mb-4">📝 Cover Letter Best Practices:</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-blue-700">
          <div>
            <h5 className="font-medium mb-2">Structure:</h5>
            <ul className="space-y-1">
              <li>• Professional header with contact info</li>
              <li>• Engaging opening paragraph</li>
              <li>• 1-2 body paragraphs highlighting fit</li>
              <li>• Strong closing with call to action</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium mb-2">Content Tips:</h5>
            <ul className="space-y-1">
              <li>• Address specific requirements</li>
              <li>• Show knowledge of the company</li>
              <li>• Quantify achievements when possible</li>
              <li>• Maintain professional tone</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium mb-2">Final Steps:</h5>
            <ul className="space-y-1">
              <li>• Proofread for errors</li>
              <li>• Customize for each application</li>
              <li>• Save as PDF when submitting</li>
              <li>• Keep it to one page</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
