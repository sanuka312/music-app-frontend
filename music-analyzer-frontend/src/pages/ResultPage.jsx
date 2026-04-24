import Navbar from '../components/common/Navbar'
import { useAnalysisContext } from '../context/useAnalysisContext'
import AnalysisCard from '../components/analysis/AnalysisCard'

function ResultPage() {
  const { analysisResult } = useAnalysisContext()

  if (!analysisResult) {
    return (
      <div>
        <Navbar />
        <h2>No analysis result found</h2>
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <h1>Analysis Result</h1>

      <AnalysisCard result={analysisResult} />
    </div>
  )
}

export default ResultPage