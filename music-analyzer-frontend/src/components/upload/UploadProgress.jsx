function UploadProgress({ progress }) {
  return (
    <div className="upload-progress">
      <p className="upload-progress-text">Uploading: {progress}%</p>
      <div className="upload-progress-bar">
        <div
          className="upload-progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

export default UploadProgress;