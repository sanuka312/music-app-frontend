import Navbar from '../components/common/Navbar';
import { useAnalysisContext } from '../context/useAnalysisContext';
import '../styles/resultPage.css';

function ResultPage() {
  const { analysisResult } = useAnalysisContext();

  const comparison = analysisResult?.data;
  const userAnalysis = comparison?.userAnalysis;
  const originalAnalysis = comparison?.originalAnalysis;

  if (!comparison) {
    return (
      <div>
        <Navbar />
        <main className="result-page">
          <h1>No Analysis Result Found</h1>
          <p>Please upload both audio files first.</p>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <main className="result-page">
        <section className="result-card">
          <h1>Pitch Comparison Result</h1>

          <div className="result-grid">
            <div className="result-box">
              <h2>Your Singing Audio</h2>
              <p><strong>Pitch:</strong> {userAnalysis?.pitch || 'N/A'}</p>
              <p><strong>Note:</strong> {userAnalysis?.note || userAnalysis?.notes?.[0] || 'N/A'}</p>
              <p><strong>Scale:</strong> {userAnalysis?.scale || 'N/A'}</p>
            </div>

            <div className="result-box">
              <h2>Original Audio</h2>
              <p><strong>Pitch:</strong> {originalAnalysis?.pitch || 'N/A'}</p>
              <p><strong>Note:</strong> {originalAnalysis?.note || originalAnalysis?.notes?.[0] || 'N/A'}</p>
              <p><strong>Scale:</strong> {originalAnalysis?.scale || 'N/A'}</p>
            </div>
          </div>

          <div className="comparison-box">
            <h2>Comparison</h2>
            <p>
              <strong>Semitone Difference:</strong>{' '}
              {comparison.semitoneDifference}
            </p>
            <p>
              <strong>Recommendation:</strong>{' '}
              {comparison.recommendation}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ResultPage;