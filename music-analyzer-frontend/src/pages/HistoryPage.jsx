import Navbar from '../components/common/Navbar'
import { useAnalysisContext } from '../context/useAnalysisContext'
import '../styles/history.css'

function HistoryPage() {
  const { analysisHistory, clearHistory } = useAnalysisContext()

  return (
    <div>
      <Navbar />

      <main className="history-page">
        <div className="history-header">
          <div>
            <h1>Analysis History</h1>
            <p>View your previous audio analysis results.</p>
          </div>

          {analysisHistory.length > 0 && (
            <button className="clear-history-button" onClick={clearHistory}>
              Clear History
            </button>
          )}
        </div>

        {analysisHistory.length === 0 ? (
          <div className="empty-history">
            <h2>No history found</h2>
            <p>Upload and analyze an audio file to see your history here.</p>
          </div>
        ) : (
          <div className="history-list">
            {analysisHistory.map((item, index) => (
              <div className="history-card" key={`${item.fileName}-${index}`}>
                <h3>{item.fileName || `Audio ${index + 1}`}</h3>

                <p><span>Pitch:</span> {item.pitch || 'N/A'}</p>
                <p><span>Note:</span> {item.note || 'N/A'}</p>
                <p><span>Scale:</span> {item.scale || 'N/A'}</p>
                <p><span>Duration:</span> {item.duration || 'N/A'}</p>

                <small>{item.uploadedAt || 'No upload date'}</small>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default HistoryPage