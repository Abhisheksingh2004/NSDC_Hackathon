import React, { useState } from 'react';
import { useResume } from '../contexts/ResumeContext';
import Template1 from './templates/Template1';
import Template2 from './templates/Template2';
import Template3 from './templates/Template3';
import Template4 from './templates/Template4';
import { EyeIcon, DocumentArrowDownIcon, PencilIcon } from '@heroicons/react/24/outline';
import { exportToPDF, previewPDF } from '../utils/pdfExport';
import { toast } from 'react-hot-toast';

const templates = {
  template1: { component: Template1, name: 'Minimal', description: 'Clean, single column layout' },
  template2: { component: Template2, name: 'Professional', description: 'Two-column with sidebar' },
  template3: { component: Template3, name: 'Creative', description: 'Modern with accent colors' },
  template4: { component: Template4, name: 'Timeline', description: 'Timeline-style layout' }
};

export default function ResumePreview({ onEdit, onExport }) {
  const { resumeData, selectedTemplate, setSelectedTemplate } = useResume();
  const [isExporting, setIsExporting] = useState(false);
  const SelectedTemplate = templates[selectedTemplate].component;

  const handleExportPDF = async () => {
    try {
      setIsExporting(true);
      const filename = `${resumeData.contact.name || 'Resume'}_${templates[selectedTemplate].name}.pdf`;

      await exportToPDF('resume-preview', filename);
      toast.success('Resume exported successfully!');

      // Also call the parent onExport if provided
      if (onExport) {
        onExport();
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export resume. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePreviewPDF = async () => {
    try {
      await previewPDF('resume-preview');
      toast.success('PDF preview opened in new tab');
    } catch (error) {
      console.error('Preview error:', error);
      toast.error('Failed to preview PDF. Please try again.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Preview Your Resume</h2>
        <p className="text-lg text-gray-600">
          Choose a template and see how your resume looks. You can switch between templates anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Template Selector */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Template</h3>
            <div className="space-y-3">
              {Object.entries(templates).map(([templateId, template]) => (
                <button
                  key={templateId}
                  onClick={() => setSelectedTemplate(templateId)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${selectedTemplate === templateId
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  <div className="font-medium text-gray-900">{template.name}</div>
                  <div className="text-sm text-gray-600 mt-1">{template.description}</div>
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <button
                onClick={onEdit}
                className="w-full btn-secondary flex items-center justify-center"
              >
                <PencilIcon className="h-5 w-5 mr-2" />
                Edit Resume
              </button>

              <button
                onClick={handlePreviewPDF}
                className="w-full btn-secondary flex items-center justify-center"
              >
                <EyeIcon className="h-5 w-5 mr-2" />
                Preview PDF
              </button>

              <button
                onClick={handleExportPDF}
                disabled={isExporting}
                className="w-full btn-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExporting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Exporting...
                  </>
                ) : (
                  <>
                    <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                    Download PDF
                  </>
                )}
              </button>
            </div>

            {/* Resume Stats */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Resume Stats</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Sections:</span>
                  <span>{getFilledSections(resumeData)}/8</span>
                </div>
                <div className="flex justify-between">
                  <span>Experience:</span>
                  <span>{resumeData.experience.length} items</span>
                </div>
                <div className="flex justify-between">
                  <span>Skills:</span>
                  <span>{resumeData.skills.length} items</span>
                </div>
                <div className="flex justify-between">
                  <span>Projects:</span>
                  <span>{resumeData.projects.length} items</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg">
            {/* Preview Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center">
                <EyeIcon className="h-5 w-5 text-gray-500 mr-2" />
                <span className="font-medium text-gray-900">
                  {templates[selectedTemplate].name} Template
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Live Preview
              </div>
            </div>

            {/* Template Preview */}
            <div className="p-8 bg-white" id="resume-preview">
              <SelectedTemplate data={resumeData} />
            </div>
          </div>

          {/* Template Features */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">
              ✨ {templates[selectedTemplate].name} Template Features:
            </h4>
            <div className="text-sm text-blue-700">
              {getTemplateFeatures(selectedTemplate)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getFilledSections(resumeData) {
  let count = 0;
  if (resumeData.contact.name) count++;
  if (resumeData.summary) count++;
  if (resumeData.experience.length > 0) count++;
  if (resumeData.education.length > 0) count++;
  if (resumeData.skills.length > 0) count++;
  if (resumeData.projects.length > 0) count++;
  if (resumeData.certifications.length > 0) count++;
  if (resumeData.achievements.length > 0) count++;
  return count;
}

function getTemplateFeatures(templateId) {
  const features = {
    template1: 'Single column layout, clean typography, easy to read, ATS-friendly format',
    template2: 'Two-column design, skills sidebar, professional appearance, efficient space usage',
    template3: 'Modern design, accent colors, section dividers, creative yet professional',
    template4: 'Timeline layout, visual hierarchy, modern typography, great for storytelling'
  };
  return features[templateId];
}
