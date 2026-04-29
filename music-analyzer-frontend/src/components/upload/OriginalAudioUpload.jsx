import { useRef, useState } from 'react'
import { useAnalysisContext } from '../../context/useAnalysisContext.js'
import '../../styles/uploadForm.css'
import AudioPreview from './AudioPreview.jsx'

const VALID_AUDIO_TYPES = [
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/x-wav',
  'audio/webm',
  'audio/ogg',
  'audio/mp4',
  'audio/x-m4a',
]

function OriginalAudioUpload() {
  const { originalAudioFile, setOriginalAudioFile } = useAnalysisContext()
  const [errorMessage, setErrorMessage] = useState('')
  const originalAudioInputRef = useRef(null)

  const handleFileChange = (event) => {
    if (originalAudioFile) return

    const file = event.target.files?.[0]

    if (!file) return

    if (!VALID_AUDIO_TYPES.includes(file.type)) {
      setErrorMessage('Please select a valid audio file.')
      setOriginalAudioFile(null)
      event.target.value = ''
      return
    }

    setErrorMessage('')
    setOriginalAudioFile(file)
  }

  const handleRemoveFile = () => {
    setOriginalAudioFile(null)
    setErrorMessage('')
    if (originalAudioInputRef.current) {
      originalAudioInputRef.current.value = ''
    }
  }

  return (
    <div className="upload-form-wrapper">
      <div className="upload-form" role="group" aria-label="Upload original audio">
        <div className="upload-form-group">
          <label htmlFor="originalAudioFile" className="upload-label">
            Choose Original Audio File
          </label>

          <input
            id="originalAudioFile"
            ref={originalAudioInputRef}
            type="file"
            accept="audio/*"
            className="upload-input"
            onChange={handleFileChange}
            disabled={Boolean(originalAudioFile)}
          />
        </div>

        {originalAudioFile && (
          <div className="selected-file-card">
            <div className="selected-file-info">
              <p className="selected-file-name">{originalAudioFile.name}</p>
              <p className="selected-file-size">
                {(originalAudioFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            <button
              type="button"
              className="remove-file-button"
              onClick={handleRemoveFile}
            >
              Remove
            </button>
          </div>
        )}

        {originalAudioFile && <AudioPreview file={originalAudioFile} />}

        {errorMessage && <p className="upload-error">{errorMessage}</p>}
      </div>
    </div>
  )
}

export default OriginalAudioUpload

