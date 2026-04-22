import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoGrid from './components/VideoGrid';
import VideoPlayerView from './components/VideoPlayerView';

export default function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSidebarItem, setActiveSidebarItem] = useState('Home');

  const handleGoHome = () => {
    setCurrentSong(null);
    setSearchQuery('');
    setActiveSidebarItem('Home');
  };

  const handleSidebarNavigate = (item) => {
    setActiveSidebarItem(item);
    setCurrentSong(null); // Go back to grid when navigating
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0f0f0f] text-white">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} onGoHome={handleGoHome} />
      <div className="flex flex-1 overflow-hidden">
        {/* We can hide sidebar when viewing a video to be more like YouTube, or keep it collapsible */}
        {!currentSong && <Sidebar activeItem={activeSidebarItem} onNavigate={handleSidebarNavigate} />}
        {currentSong ? (
          <VideoPlayerView key={currentSong.id} song={currentSong} onSongSelect={setCurrentSong} />
        ) : (
          <VideoGrid onSongSelect={setCurrentSong} searchQuery={searchQuery} />
        )}
      </div>
    </div>
  );
}
