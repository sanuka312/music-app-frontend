import api from './api';

export const uploadAudioForAnalysis = async (formData, onUploadProgress) => {
  const response = await api.post('/analyze', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress,
  });

  return response.data;
};
