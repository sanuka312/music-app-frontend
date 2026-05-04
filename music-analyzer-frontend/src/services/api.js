import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export default api;

//upload Audio
export const uploadAudio= async (file) =>{
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/api/audio/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

//analyze audio
export const analyzeAudio=async (file) =>{
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/api/audio/analyze', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

//compare audio
export const compareAudio=async (userAudio, originalAudio,onUploadProgress) =>{
  const formData = new FormData();
  formData.append('userAudio', userAudio);
  formData.append('originalAudio', originalAudio);
  const response = await api.post('/api/analysis/compare', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress,
  });
  return response.data;
};

//get analysis history
export const getAnalysisHistory = async () => {
  const response = await api.get('/api/analysis/history');
  return response.data;
};