import { useEffect, useState } from 'react'
import Navbar from '../components/common/Navbar'
import { getAnalysisHistory } from '../services/api'
import '../styles/history.css'

function HistoryPage() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    const loadHistory = async () => {
      const response = await getAnalysisHistory()
      // API may return { data: [...] } or a plain array; getAnalysisHistory() is already response.data from axios
      setHistory(Array.isArray(response) ? response : response?.data ?? [])
    }

    loadHistory()
  }, [])

  return (
    <div>
      <Navbar />

      <main className="history-page">
        <div className="history-header">
          <div>
            <h1>Analysis History</h1>
            <p>View your previous pitch comparison results.</p>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="empty-history">
            <h2>No history found</h2>
            <p>Upload and compare audio files to see your history here.</p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((item, index) => {
              const userAnalysis = item.userAnalysis || {}
              const originalAnalysis = item.originalAnalysis || {}

              return (
                <div className="history-card" key={`${item.uploadedAt ?? item.id}-${index}`}>
                  <h3>Comparison {index + 1}</h3>

                  <p><span>Your Audio:</span> {item.userFileName || 'N/A'}</p>
                  <p><span>Original Audio:</span> {item.originalFileName || 'N/A'}</p>

                  <p><span>Your Pitch:</span> {userAnalysis.pitch || 'N/A'}</p>
                  <p><span>Your Note:</span> {userAnalysis.note || 'N/A'}</p>
                  <p><span>Your Scale:</span> {userAnalysis.scale || 'N/A'}</p>

                  <p><span>Original Pitch:</span> {originalAnalysis.pitch || 'N/A'}</p>
                  <p><span>Original Note:</span> {originalAnalysis.note || 'N/A'}</p>
                  <p><span>Original Scale:</span> {originalAnalysis.scale || 'N/A'}</p>

                  <p><span>Pitch Difference:</span> {item.pitchSemitoneDifference ?? item.semitoneDifference ?? 'N/A'}</p>
                  <p><span>Key Difference:</span> {item.keySemitoneDifference ?? 'Unknown'}</p>
                  <p><span>Recommendation:</span> {item.recommendation || 'N/A'}</p>

                  <small>{item.uploadedAt || 'No upload date'}</small>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

export default HistoryPage
