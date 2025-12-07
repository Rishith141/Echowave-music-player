import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Songs from './pages/Songs';
import Player from './pages/Player';
import Playlists from './pages/Playlists';
import PlaylistView from './pages/PlaylistView';
import Search from './pages/Search';
import Sidebar from './components/Sidebar';
import AudioPlayer from './components/AudioPlayer';
import LikedSongs from './pages/LikedSongs';
import PlaylistManager from './pages/PlaylistManager';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  return (
    <div className="w-full h-full bg-dark text-white flex relative">
      {/* Dark horror overlay - vignette effect (lighter) */}
      <div className="fixed inset-0 pointer-events-none z-50" style={{
        background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%)'
      }} />
      
      {/* Left sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />

      {/* Main content area */}
      <div className="flex-1 pb-28 relative transition-all duration-300">
        <div className="h-full overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/songs" element={<Songs />} />
            <Route path="/liked-songs" element={<LikedSongs />} />
            <Route path="/create-playlist" element={<PlaylistManager />} />
            <Route path="/player" element={<Player />} />
            <Route path="/playlists" element={<Playlists />} />
            <Route path="/playlists/:id" element={<PlaylistView />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </div>
      </div>

      {/* Bottom player bar (global) */}
      <AudioPlayer />
    </div>
  );
}

export default App;
