import { useCallback, useMemo, useState } from 'react'
import { AnalysisContext } from './analysisContextObject.js'

export function AnalysisProvider({ children }) {
  const [analysisResult, setAnalysisResult] = useState(null)
  const [analysisHistory, setAnalysisHistory] = useState([])

  const addToHistory = useCallback((result) => {
    setAnalysisHistory((previousHistory) => [...previousHistory, result])
  }, [])

  const clearHistory = useCallback(() => {
    setAnalysisHistory([])
  }, [])

  const value = useMemo(
    () => ({ analysisResult, setAnalysisResult, analysisHistory, addToHistory, clearHistory }),
    [analysisResult, analysisHistory, addToHistory, clearHistory],
  )

  return (
    <AnalysisContext.Provider value={value}>{children}</AnalysisContext.Provider>
  )
}
