import React, { useState, useRef } from 'react';
import PlayerControls from './PlayerControls';
import Playlist from './Playlist';
import './MusicPlayer.css';

const tracks = [
  {
    title: 'Lowkey',
    artist: 'NIKI',
    src: 'https://dn721601.ca.archive.org/0/items/niki-lowkey-official-visualizer/NIKI%20-%20lowkey%20%28Official%20Visualizer%29.mp3',
    image: 'https://www.nme.com/wp-content/uploads/2021/08/niki-every-summertime-081021.jpg', // Example NIKI image
  },
  {
    title: 'marilag',
    artist: 'Paula Nicole tupas',
    src: 'https://ia800803.us.archive.org/34/items/dionela-marilag-official-lyric-video/Dionela%20-%20Marilag%20%28Official%20Lyric%20Video%29.mp3',
     image: 'https://th.bing.com/th/id/R.f7cd41e6980ba74ca23d82555cd6c1f2?rik=GqZ9JLf8oVogCw&riu=http%3a%2f%2fphilnews.ph%2fwp-content%2fuploads%2f2022%2f08%2fjoshua-garcia-2.jpg&ehk=0SGA3%2b%2bMwMJTY8vxpGNWbNZDi%2bXS6HdqZ83BHNT3jcw%3d&risl=&pid=ImgRaw&r=0', // Example NIKI image
  },
  {
    title: 'Sample Track 2',
    artist: 'JOSHUA PIQUERO',
    src: 'https://ia801207.us.archive.org/22/items/7.kjhgc/11.%207101133319298993409.mp4',
    image: 'https://scontent.fmnl13-3.fna.fbcdn.net/v/t39.30808-6/483862931_1706832006921534_3401832546983735571_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=86c6b0&_nc_eui2=AeFuoEonrniuvac-vN4NoY65uw3BRZ5XesO7DcFFnld6w1rQxq1st1bhr4AA_GKjst8P6QDR2ljhiMGjBP8APIGQ&_nc_ohc=j0_aMlDDkgYQ7kNvwHzp-oE&_nc_oc=AdlYcDC0p3O7DyBTFgNS6IQrjb-YOTn9LaKnDX5WK3Pz9eriXLrNRJlzsrNVKx-tqM4&_nc_zt=23&_nc_ht=scontent.fmnl13-3.fna&_nc_gid=7YapJlz6iDA8oXNN_NaIcQ&oh=00_AfV7dprWwpcPyaOm-ZYdUaaipt1aL4TQNCrXts70n-1Ujw&oe=68A09002',
  },
  {
    title: 'Sample Track 2',
    artist: 'Artist 2',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    image: 'https://via.placeholder.com/120x120?text=Artist+2',
  },
  {
    title: 'Sample Track 2',
    artist: 'Artist 2',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    image: 'https://via.placeholder.com/120x120?text=Artist+2',
  },
];

function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const playTrack = (index) => {
    setCurrentTrack(index);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  React.useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  return (
    <div className="music-player">
      <img
        src={tracks[currentTrack].image}
        alt={tracks[currentTrack].artist}
        style={{
          width: '120px',
          height: '120px',
          objectFit: 'cover',
          borderRadius: '50%',
          marginBottom: '1rem',
          boxShadow: '0 2px 12px rgba(30, 60, 114, 0.15)'
        }}
      />
      <h2>{tracks[currentTrack].title}</h2>
      <h4>{tracks[currentTrack].artist}</h4>
      <audio ref={audioRef} src={tracks[currentTrack].src} />
      <PlayerControls
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrev={handlePrev}
      />
      <Playlist tracks={tracks} currentTrack={currentTrack} playTrack={playTrack} />
    </div>
  );
}

export default MusicPlayer;
