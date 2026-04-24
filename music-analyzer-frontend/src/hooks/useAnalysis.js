import { useMemo } from 'react'

function useAnalysis(analysisResult) {
  const summary = useMemo(() => analysisResult?.summary || null, [analysisResult])

  return { summary }
}

export default useAnalysis
