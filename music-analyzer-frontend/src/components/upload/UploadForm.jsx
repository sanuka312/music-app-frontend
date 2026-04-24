import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/uploadForm.css';
import AudioPreview from './AudioPreview';
import UploadProgress from './UploadProgress';
import { useAnalysisContext } from '../../context/useAnalysisContext.js';
import { uploadAudioForAnalysis } from '../../services/analysisService';

function UploadForm() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const { setAnalysisResult, addToHistory } = useAnalysisContext();

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const validAudioTypes = [
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/x-wav',
      'audio/webm',
      'audio/ogg',
      'audio/mp4',
      'audio/x-m4a',
    ];

    if (!validAudioTypes.includes(file.type)) {
      setErrorMessage('Please select a valid audio file.');
      setSelectedFile(null);
      return;
    }

    setErrorMessage('');
    setSelectedFile(file);
    setUploadProgress(0);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setErrorMessage('Please choose an audio file first.');
      return;
    }

    try {
      setIsUploading(true);
      setErrorMessage('');
      setUploadProgress(0);

      const formData = new FormData();
      formData.append('audio', selectedFile);

      const responseData = await uploadAudioForAnalysis(formData, (progressEvent) => {
        if (!progressEvent.total) {
          return;
        }

        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );

        setUploadProgress(percentCompleted);
      });

      setAnalysisResult(responseData);
      addToHistory({
        ...responseData,
        fileName: selectedFile.name,
        uploadedAt: new Date().toLocaleString(),
      });
      navigate('/result');
    } catch (error) {
      console.error('Upload failed:', error);
      setErrorMessage('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setErrorMessage('');
  };

  return (
    <div className="upload-form-wrapper">
      <form className="upload-form" onSubmit={handleSubmit}>
        <div className="upload-form-group">
          <label htmlFor="audioFile" className="upload-label">
            Choose Audio File
          </label>

          <input
            id="audioFile"
            type="file"
            accept="audio/*"
            className="upload-input"
            onChange={handleFileChange}
          />
        </div>

        {selectedFile && (
          <div className="selected-file-card">
            <div className="selected-file-info">
              <p className="selected-file-name">{selectedFile.name}</p>
              <p className="selected-file-size">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              className="remove-file-button"
              onClick={handleRemoveFile}
              disabled={isUploading}
            >
              Remove
            </button>
          </div>
        )}

        {selectedFile && <AudioPreview file={selectedFile} />}

        {isUploading && <UploadProgress progress={uploadProgress} />}

        {errorMessage && <p className="upload-error">{errorMessage}</p>}

        <button
          type="submit"
          className="analyze-button"
          disabled={!selectedFile || isUploading}
        >
          {isUploading ? 'Analyzing...' : 'Analyze Audio'}
        </button>
      </form>
    </div>
  );
}

export default UploadForm;