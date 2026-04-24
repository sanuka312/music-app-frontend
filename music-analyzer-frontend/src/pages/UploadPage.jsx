import Navbar from '../components/common/Navbar';
import UploadForm from '../components/upload/UploadForm';
import '../styles/uploadPage.css';

function UploadPage() {
  return (
    <div>
      <Navbar />
      <main className="upload-page">
        <section className="upload-page-content">
          <h1>Upload Your Audio</h1>
          <p>
            Select a singing recording to analyze pitch, notes, and other music details.
          </p>
          <UploadForm />
        </section>
      </main>
    </div>
  );
}

export default UploadPage;