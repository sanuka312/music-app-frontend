function AnalysisCard({ result }) {
  if (!result) {
    return <div>No analysis result found</div>
  }

  return (
    <div className="analysis-card">
      <h2>Analysis Result</h2>

      <div className="analysis-item">
        <span>Pitch:</span>
        <strong>{result.pitch}</strong>
      </div>

      <div className="analysis-item">
        <span>Note:</span>
        <strong>{result.note}</strong>
      </div>

      <div className="analysis-item">
        <span>Scale:</span>
        <strong>{result.scale}</strong>
      </div>
    </div>
  )
}

export default AnalysisCard