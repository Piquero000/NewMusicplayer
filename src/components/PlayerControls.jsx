import React from 'react';
import './PlayerControls.css';

function PlayerControls({ isPlaying, onPlayPause, onNext, onPrev }) {
  return (
    <div className="player-controls">
      <button onClick={onPrev} aria-label="Previous">
        ⏮️
      </button>
      <button onClick={onPlayPause} aria-label="Play/Pause">
        {isPlaying ? '⏸️' : '▶️'}
      </button>
      <button onClick={onNext} aria-label="Next">
        ⏭️
      </button>
    </div>
  );
}

export default PlayerControls;
