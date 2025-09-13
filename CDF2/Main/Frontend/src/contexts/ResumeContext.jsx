import React, { createContext, useContext, useReducer, useState } from 'react';

const ResumeContext = createContext();

export function useResume() {
  return useContext(ResumeContext);
}

// Initial resume structure
const initialResumeState = {
  contact: {
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    location: '',
    website: ''
  },
  summary: '',
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  achievements: []
};

function resumeReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_CONTACT':
      return {
        ...state,
        contact: { ...state.contact, ...action.payload }
      };
    case 'UPDATE_SUMMARY':
      return {
        ...state,
        summary: action.payload
      };
    case 'ADD_EDUCATION':
      return {
        ...state,
        education: [...state.education, action.payload]
      };
    case 'UPDATE_EDUCATION':
      return {
        ...state,
        education: state.education.map((item, index) =>
          index === action.index ? { ...item, ...action.payload } : item
        )
      };
    case 'REMOVE_EDUCATION':
      return {
        ...state,
        education: state.education.filter((_, index) => index !== action.index)
      };
    case 'ADD_EXPERIENCE':
      return {
        ...state,
        experience: [...state.experience, action.payload]
      };
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.map((item, index) =>
          index === action.index ? { ...item, ...action.payload } : item
        )
      };
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.filter((_, index) => index !== action.index)
      };
    case 'UPDATE_SKILLS':
      return {
        ...state,
        skills: action.payload
      };
    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [...state.projects, action.payload]
      };
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map((item, index) =>
          index === action.index ? { ...item, ...action.payload } : item
        )
      };
    case 'REMOVE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter((_, index) => index !== action.index)
      };
    case 'UPDATE_CERTIFICATIONS':
      return {
        ...state,
        certifications: action.payload
      };
    case 'UPDATE_ACHIEVEMENTS':
      return {
        ...state,
        achievements: action.payload
      };
    case 'LOAD_RESUME':
      return {
        ...state,
        ...action.payload
      };
    case 'RESET_RESUME':
      return initialResumeState;
    default:
      return state;
  }
}

export function ResumeProvider({ children }) {
  const [resumeData, dispatch] = useReducer(resumeReducer, initialResumeState);
  const [selectedTemplate, setSelectedTemplate] = useState('template1');
  const [isProcessing, setIsProcessing] = useState(false);

  const value = {
    resumeData,
    dispatch,
    selectedTemplate,
    setSelectedTemplate,
    isProcessing,
    setIsProcessing
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
}
