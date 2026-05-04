import { useEffect, useMemo, useRef } from 'react';

function AudioPreview({ file }) {
  const pendingRevokeTimeoutsRef = useRef(new Map());

  const audioUrl = useMemo(() => {
    if (!file) {
      return '';
    }

    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    if (!audioUrl) {
      return undefined;
    }

    const pendingRevokeTimeouts = pendingRevokeTimeoutsRef.current;
    //checks if the audioUrl is already in the map and if it is, it clears the timeout and deletes the audioUrl from the map
    const existingTimeoutId = pendingRevokeTimeouts.get(audioUrl);
    if (existingTimeoutId) {
      clearTimeout(existingTimeoutId);
      pendingRevokeTimeouts.delete(audioUrl);
    }

    return () => {
      //sets a timeout to revoke the audioUrl after 150ms
      const timeoutId = setTimeout(() => {
        URL.revokeObjectURL(audioUrl);
        pendingRevokeTimeouts.delete(audioUrl);
      }, 150);

      pendingRevokeTimeouts.set(audioUrl, timeoutId);
    };
  }, [audioUrl]);

  return (
    <div className="audio-preview">
      <h3>Audio Preview</h3>

      <audio key={audioUrl} controls src={audioUrl} className="audio-player">
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

export default AudioPreview;