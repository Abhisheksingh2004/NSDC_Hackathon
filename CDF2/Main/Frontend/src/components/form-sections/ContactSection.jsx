import React from 'react';
import { useResume } from '../../contexts/ResumeContext';

export default function ContactSection() {
  const { resumeData, dispatch } = useResume();
  const { contact } = resumeData;

  const handleChange = (field, value) => {
    dispatch({
      type: 'UPDATE_CONTACT',
      payload: { [field]: value }
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            value={contact.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className="input-field"
            placeholder="John Doe"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            value={contact.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="input-field"
            placeholder="john.doe@email.com"
            required
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            value={contact.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="input-field"
            placeholder="+91 9876543210"
            required
          />
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <input
            type="text"
            id="location"
            value={contact.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="input-field"
            placeholder="City, State, Country"
          />
        </div>

        <div>
          <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn Profile
          </label>
          <input
            type="url"
            id="linkedin"
            value={contact.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            className="input-field"
            placeholder="https://linkedin.com/in/johndoe"
          />
        </div>

        <div>
          <label htmlFor="github" className="block text-sm font-medium text-gray-700 mb-2">
            GitHub Profile
          </label>
          <input
            type="url"
            id="github"
            value={contact.github}
            onChange={(e) => handleChange('github', e.target.value)}
            className="input-field"
            placeholder="https://github.com/johndoe"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
            Portfolio/Website
          </label>
          <input
            type="url"
            id="website"
            value={contact.website}
            onChange={(e) => handleChange('website', e.target.value)}
            className="input-field"
            placeholder="https://johndoe.com"
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-800 mb-2">💡 Pro Tips:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Use a professional email address</li>
          <li>• Include your LinkedIn profile to increase visibility</li>
          <li>• Add your GitHub if you're in tech</li>
          <li>• Use a consistent format for all URLs</li>
        </ul>
      </div>
    </div>
  );
}
