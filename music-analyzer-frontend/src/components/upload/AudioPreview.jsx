import { useEffect, useMemo } from 'react';

function AudioPreview({ file }) {
  const audioUrl = useMemo(() => {
    if (!file) {
      return '';
    }
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  return (
    <div className="audio-preview">
      <h3>Audio Preview</h3>
      <audio controls src={audioUrl} className="audio-player">
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

export default AudioPreview;