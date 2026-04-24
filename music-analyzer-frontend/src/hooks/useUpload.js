import { useState } from 'react'
import { uploadAudio } from '../services/analysisService.js'

function useUpload() {
  const [isUploading, setIsUploading] = useState(false)

  const submitFile = async (file) => {
    setIsUploading(true)
    try {
      return await uploadAudio(file)
    } finally {
      setIsUploading(false)
    }
  }

  return { isUploading, submitFile }
}

export default useUpload
