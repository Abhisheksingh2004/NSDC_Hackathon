import React, { useState } from 'react';
import { useResume } from '../../contexts/ResumeContext';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function CertificationsSection() {
  const { resumeData, dispatch } = useResume();
  const { certifications } = resumeData;
  const [newCertification, setNewCertification] = useState('');

  const addCertification = () => {
    if (newCertification.trim() && !certifications.includes(newCertification.trim())) {
      dispatch({
        type: 'UPDATE_CERTIFICATIONS',
        payload: [...certifications, newCertification.trim()]
      });
      setNewCertification('');
    }
  };

  const removeCertification = (certToRemove) => {
    dispatch({
      type: 'UPDATE_CERTIFICATIONS',
      payload: certifications.filter(cert => cert !== certToRemove)
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCertification();
    }
  };

  const suggestedCertifications = [
    'AWS Certified Solutions Architect',
    'Google Cloud Professional',
    'Microsoft Azure Fundamentals',
    'Certified Kubernetes Administrator (CKA)',
    'Docker Certified Associate',
    'PMP (Project Management Professional)',
    'Scrum Master Certified',
    'CISSP (Certified Information Systems Security Professional)',
    'CompTIA Security+',
    'Oracle Certified Professional',
    'Salesforce Certified Administrator',
    'Google Analytics Certified',
    'HubSpot Content Marketing Certified',
    'Six Sigma Green Belt',
    'ITIL Foundation'
  ];

  return (
    <div className="space-y-6">
      {/* Current Certifications */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Your Certifications
        </label>

        {certifications.length > 0 ? (
          <div className="space-y-2 mb-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
              >
                <span className="text-green-800 font-medium">{cert}</span>
                <button
                  onClick={() => removeCertification(cert)}
                  className="text-green-600 hover:text-green-800"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm mb-4">No certifications added yet.</p>
        )}
      </div>

      {/* Add New Certification */}
      <div>
        <label htmlFor="newCertification" className="block text-sm font-medium text-gray-700 mb-2">
          Add Certification
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            id="newCertification"
            value={newCertification}
            onChange={(e) => setNewCertification(e.target.value)}
            onKeyPress={handleKeyPress}
            className="input-field flex-1"
            placeholder="e.g., AWS Certified Solutions Architect - Associate"
          />
          <button
            onClick={addCertification}
            disabled={!newCertification.trim()}
            className="btn-primary flex items-center"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add
          </button>
        </div>
      </div>

      {/* Suggested Certifications */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Popular Certifications (Click to Add)
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {suggestedCertifications.map(cert => (
            <button
              key={cert}
              onClick={() => {
                if (!certifications.includes(cert)) {
                  dispatch({
                    type: 'UPDATE_CERTIFICATIONS',
                    payload: [...certifications, cert]
                  });
                }
              }}
              disabled={certifications.includes(cert)}
              className={`text-left p-3 rounded-lg text-sm transition-colors ${certifications.includes(cert)
                  ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-50 hover:bg-green-50 hover:text-green-700 border border-gray-200 hover:border-green-300'
                }`}
            >
              {cert}
              {certifications.includes(cert) && (
                <span className="ml-2 text-green-600">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-amber-800 mb-2">🏆 Certification Tips:</h4>
        <ul className="text-sm text-amber-700 space-y-1">
          <li>• Include the full certification name and issuing organization</li>
          <li>• Add expiration dates if relevant</li>
          <li>• List certifications relevant to your target role</li>
          <li>• Consider adding certification numbers or verification links</li>
          <li>• Include both technical and professional certifications</li>
          <li>• Order by relevance or recency</li>
        </ul>
      </div>
    </div>
  );
}
