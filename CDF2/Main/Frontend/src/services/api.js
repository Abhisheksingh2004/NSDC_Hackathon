import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const resumeAPI = {
  // Process resume from upload or form data
  processResume: async (data, isUpload = false) => {
    const formData = new FormData();

    if (isUpload) {
      formData.append('file', data.file);
      formData.append('type', 'upload');
    } else {
      formData.append('data', JSON.stringify(data));
      formData.append('type', 'form');
    }

    const response = await api.post('/process_resume', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Enhance existing resume data
  enhanceResume: async (resumeData) => {
    const response = await api.post('/enhance_resume', { resumeData });
    return response.data;
  },

  // Optimize resume for specific job
  optimizeForJob: async (resumeData, jobDescription) => {
    const response = await api.post('/optimize_resume', {
      resumeData,
      jobDescription,
    });
    return response.data;
  },

  // Generate cover letter
  generateCoverLetter: async (resumeData, jobDescription, companyName) => {
    const response = await api.post('/generate_cover_letter', {
      resumeData,
      jobDescription,
      companyName,
    });
    return response.data;
  },

  // Export resume as PDF
  exportPDF: async (resumeData, templateId) => {
    const response = await api.post('/export_pdf', {
      resumeData,
      templateId,
    }, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Save resume to Firestore
  saveResume: async (resumeData, userId) => {
    const response = await api.post('/save_resume', {
      resumeData,
      userId,
    });
    return response.data;
  },

  // Get user's saved resumes
  getUserResumes: async (userId) => {
    const response = await api.get(`/resumes/${userId}`);
    return response.data;
  },
};

export default api;
