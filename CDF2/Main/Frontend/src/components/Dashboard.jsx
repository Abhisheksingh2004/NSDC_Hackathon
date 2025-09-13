import React, { useState } from 'react';
import { useResume } from '../contexts/ResumeContext.jsx';
import { toast } from 'react-hot-toast';
import { exportToPDF } from '../utils/pdfExport';
import UploadResume from './UploadResume';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';
import JobOptimization from './JobOptimization';
import CoverLetterGenerator from './CoverLetterGenerator';
import InterviewInterface from './AIInterview/components/InterviewInterface';
import {
  DocumentTextIcon,
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

const steps = {
  UPLOAD: 'upload',
  FORM: 'form',
  PREVIEW: 'preview',
  OPTIMIZE: 'optimize',
  COVER_LETTER: 'cover_letter'
};

export default function Dashboard() {
  const [currentStep, setCurrentStep] = useState(steps.UPLOAD);
  const [isExporting, setIsExporting] = useState(false);
  const { resumeData, selectedTemplate, isProcessing } = useResume();

  const handleExportPDF = async () => {
    try {
      setIsExporting(true);

      const templates = {
        template1: 'Minimal',
        template2: 'Professional',
        template3: 'Creative',
        template4: 'Timeline'
      };

      const filename = `${resumeData.contact.name || 'Resume'}_${templates[selectedTemplate]}.pdf`;
      await exportToPDF('resume-preview', filename);

      toast.success('Resume exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export resume. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const navigationItems = [
    { key: steps.UPLOAD, label: 'Upload', icon: DocumentTextIcon },
    { key: steps.FORM, label: 'Edit', icon: DocumentTextIcon },
    { key: steps.PREVIEW, label: 'Preview', icon: DocumentTextIcon },
    { key: steps.OPTIMIZE, label: 'Optimize', icon: BriefcaseIcon },
    { key: steps.COVER_LETTER, label: 'Cover Letter', icon: ChatBubbleLeftRightIcon },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">AI Resume Builder</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentStep === item.key;
              const isCompleted = getStepIndex(currentStep) > getStepIndex(item.key);

              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentStep(item.key)}
                  className={`flex items-center px-3 py-4 text-sm font-medium border-b-2 transition-colors ${isActive
                    ? 'border-primary-500 text-primary-600'
                    : isCompleted
                      ? 'border-green-500 text-green-600 hover:text-green-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                >
                  <Icon className={`h-4 w-4 mr-2 ${isCompleted ? 'text-green-500' : ''}`} />
                  {item.label}
                  {isCompleted && <span className="ml-1 text-green-500">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isProcessing && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <SparklesIcon className="h-5 w-5 text-blue-600 mr-2 animate-spin" />
              <span className="text-blue-800 font-medium">AI is processing your resume...</span>
            </div>
          </div>
        )}

        {currentStep === steps.UPLOAD && (
          <UploadResume onNext={() => setCurrentStep(steps.FORM)} />
        )}

        {currentStep === steps.FORM && (
          <ResumeForm
            onNext={() => setCurrentStep(steps.PREVIEW)}
            onPrevious={() => setCurrentStep(steps.UPLOAD)}
          />
        )}

        {currentStep === steps.PREVIEW && (
          <ResumePreview
            onEdit={() => setCurrentStep(steps.FORM)}
            onExport={handleExportPDF}
          />
        )}

        {currentStep === steps.OPTIMIZE && (
          <JobOptimization onBack={() => setCurrentStep(steps.PREVIEW)} />
        )}

        {currentStep === steps.COVER_LETTER && (
          <CoverLetterGenerator onBack={() => setCurrentStep(steps.OPTIMIZE)} />
        )}
      </main>

      {/* Fixed Export Button */}
      {currentStep === steps.PREVIEW && (
        <div className="fixed bottom-8 right-8">
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center"
          >
            {isExporting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Exporting...
              </>
            ) : (
              <>
                <DocumentTextIcon className="h-5 w-5 mr-2" />
                Export PDF
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

function getStepIndex(step) {
  const stepOrder = [steps.UPLOAD, steps.FORM, steps.PREVIEW, steps.OPTIMIZE, steps.COVER_LETTER];
  return stepOrder.indexOf(step);
}
