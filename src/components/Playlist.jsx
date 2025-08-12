import React from 'react';
import './Playlist.css';

function Playlist({ tracks, currentTrack, playTrack }) {
  return (
    <div className="playlist">
      <h3>Playlist</h3>
      <ul>
        {tracks.map((track, idx) => (
          <li
            key={track.title}
            className={idx === currentTrack ? 'active' : ''}
            onClick={() => playTrack(idx)}
          >
            {track.title} - {track.artist}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Playlist;
