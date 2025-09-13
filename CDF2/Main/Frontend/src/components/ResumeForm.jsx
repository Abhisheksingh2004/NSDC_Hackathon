import React, { useState } from 'react';
import { useResume } from '../contexts/ResumeContext';
import ContactSection from './form-sections/ContactSection';
import SummarySection from './form-sections/SummarySection';
import ExperienceSection from './form-sections/ExperienceSection';
import EducationSection from './form-sections/EducationSection';
import SkillsSection from './form-sections/SkillsSection';
import ProjectsSection from './form-sections/ProjectsSection';
import CertificationsSection from './form-sections/CertificationsSection';
import AchievementsSection from './form-sections/AchievementsSection';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const sections = [
  { id: 'contact', title: 'Contact Information', component: ContactSection },
  { id: 'summary', title: 'Professional Summary', component: SummarySection },
  { id: 'experience', title: 'Work Experience', component: ExperienceSection },
  { id: 'education', title: 'Education', component: EducationSection },
  { id: 'skills', title: 'Skills', component: SkillsSection },
  { id: 'projects', title: 'Projects', component: ProjectsSection },
  { id: 'certifications', title: 'Certifications', component: CertificationsSection },
  { id: 'achievements', title: 'Achievements', component: AchievementsSection },
];

export default function ResumeForm({ onNext, onPrevious }) {
  const [currentSection, setCurrentSection] = useState(0);
  const { resumeData } = useResume();

  const CurrentSectionComponent = sections[currentSection].component;

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      onNext();
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    } else {
      onPrevious();
    }
  };

  const progress = ((currentSection + 1) / sections.length) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Step {currentSection + 1} of {sections.length}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(progress)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Section Navigation */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => setCurrentSection(index)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${index === currentSection
                  ? 'bg-primary-600 text-white'
                  : index < currentSection
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {section.title}
            </button>
          ))}
        </div>
      </div>

      {/* Current Section */}
      <div className="card">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {sections[currentSection].title}
          </h2>
          <p className="text-gray-600 mt-2">
            {getSectionDescription(sections[currentSection].id)}
          </p>
        </div>

        <CurrentSectionComponent />
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrevious}
          className="flex items-center px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ChevronLeftIcon className="h-5 w-5 mr-1" />
          Previous
        </button>

        <button
          onClick={handleNext}
          className="flex items-center btn-primary"
        >
          {currentSection === sections.length - 1 ? 'Continue to Preview' : 'Next'}
          {currentSection !== sections.length - 1 && (
            <ChevronRightIcon className="h-5 w-5 ml-1" />
          )}
        </button>
      </div>
    </div>
  );
}

function getSectionDescription(sectionId) {
  const descriptions = {
    contact: 'Add your basic contact information and professional links.',
    summary: 'Write a compelling professional summary that highlights your key strengths.',
    experience: 'List your work experience, starting with your most recent position.',
    education: 'Add your educational background, certifications, and relevant coursework.',
    skills: 'List your technical and soft skills relevant to your target role.',
    projects: 'Showcase your key projects that demonstrate your abilities.',
    certifications: 'Include any professional certifications or licenses.',
    achievements: 'Highlight your notable accomplishments and awards.',
  };
  return descriptions[sectionId] || '';
}
