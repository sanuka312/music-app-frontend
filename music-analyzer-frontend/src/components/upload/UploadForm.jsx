import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/uploadForm.css';
import AudioPreview from './AudioPreview';
import UploadProgress from './UploadProgress';
import { useAnalysisContext } from '../../context/useAnalysisContext.js';
import { compareAudio } from '../../services/api';

function UploadForm() {
  const [userAudio, setUserAudio] = useState(null);
  const [originalAudio, setOriginalAudio] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const { setAnalysisResult, addToHistory } = useAnalysisContext();
  const userAudioInputRef = useRef(null);
  const originalAudioInputRef = useRef(null);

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

  const MAX_UPLOAD_SIZE_BYTES = 6 * 1024 * 1024; // 6 MB

  const validateAudioFile = (file) => {
    if (!file) return false;

    if (file.size > MAX_UPLOAD_SIZE_BYTES) {
      setErrorMessage('Maximum upload file size is 6 MB.');
      return false;
    }

    if (!validAudioTypes.includes(file.type)) {
      setErrorMessage('Please select a valid audio file.');
      return false;
    }

    return true;
  };

  const handleUserAudioChange = (event) => {
    if (userAudio) {
      return;
    }

    const file = event.target.files[0];

    if (!validateAudioFile(file)) {
      setUserAudio(null);
      event.target.value = '';
      return;
    }

    setErrorMessage('');
    setUserAudio(file);
    setUploadProgress(0);
  };

  const handleOriginalAudioChange = (event) => {
    if (originalAudio) {
      return;
    }

    const file = event.target.files[0];

    if (!validateAudioFile(file)) {
      setOriginalAudio(null);
      event.target.value = '';
      return;
    }

    setErrorMessage('');
    setOriginalAudio(file);
    setUploadProgress(0);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!userAudio || !originalAudio) {
      setErrorMessage('Please upload both your singing audio and original audio.');
      return;
    }

    try {
      setIsUploading(true);
      setErrorMessage('');
      setUploadProgress(0);

      const responseData = await compareAudio(
        userAudio,
        originalAudio,
        (progressEvent) => {
          if (!progressEvent.total) return;

          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );

          setUploadProgress(percentCompleted);
        }
      );

      console.log('COMPARE RESPONSE:', responseData);

      setUploadProgress(100);
      setAnalysisResult(responseData);

      addToHistory({
        ...responseData,
        userFileName: userAudio.name,
        originalFileName: originalAudio.name,
        uploadedAt: new Date().toLocaleString(),
      });

      navigate('/result');
    } catch (error) {
      console.error('Upload failed:', error);
      setErrorMessage('Analysis failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveUserAudio = () => {
    setUserAudio(null);
    setUploadProgress(0);
    setErrorMessage('');
    if (userAudioInputRef.current) {
      userAudioInputRef.current.value = '';
    }
  };

  const handleRemoveOriginalAudio = () => {
    setOriginalAudio(null);
    setUploadProgress(0);
    setErrorMessage('');
    if (originalAudioInputRef.current) {
      originalAudioInputRef.current.value = '';
    }
  };

  return (
    <div className="upload-form-wrapper">
      <form className="upload-form" onSubmit={handleSubmit}>
        <div className="upload-form-group">
          <label htmlFor="userAudio" className="upload-label">
            Choose Your Singing Audio
          </label>

          <input
            id="userAudio"
            ref={userAudioInputRef}
            type="file"
            accept="audio/*"
            className="upload-input"
            onChange={handleUserAudioChange}
            disabled={Boolean(userAudio) || isUploading}
          />
        </div>

        {userAudio && (
          <div className="selected-file-card">
            <div className="selected-file-info">
              <p className="selected-file-name">{userAudio.name}</p>
              <p className="selected-file-size">
                {(userAudio.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              className="remove-file-button"
              onClick={handleRemoveUserAudio}
              disabled={isUploading}
            >
              Remove
            </button>
          </div>
        )}

        {userAudio && <AudioPreview file={userAudio} />}

        <div className="upload-form-group">
          <label htmlFor="originalAudio" className="upload-label">
            Choose Original Audio
          </label>

          <input
            id="originalAudio"
            ref={originalAudioInputRef}
            type="file"
            accept="audio/*"
            className="upload-input"
            onChange={handleOriginalAudioChange}
            disabled={Boolean(originalAudio) || isUploading}
          />
        </div>

        {originalAudio && (
          <div className="selected-file-card">
            <div className="selected-file-info">
              <p className="selected-file-name">{originalAudio.name}</p>
              <p className="selected-file-size">
                {(originalAudio.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              className="remove-file-button"
              onClick={handleRemoveOriginalAudio}
              disabled={isUploading}
            >
              Remove
            </button>
          </div>
        )}

        {originalAudio && <AudioPreview file={originalAudio} />}

        {isUploading && <UploadProgress progress={uploadProgress} />}

        {errorMessage && <p className="upload-error">{errorMessage}</p>}

        <button
          type="submit"
          className="analyze-button"
          disabled={!userAudio || !originalAudio || isUploading}
        >
          {isUploading ? 'Analyzing...' : 'Analyze & Compare'}
        </button>
      </form>
    </div>
  );
}

export default UploadForm;

