import React from 'react';
import { Menu, Search, VideoCall, Notifications, AccountCircle } from '@mui/icons-material';
import { IconButton } from '@mui/material';

export default function Header({ searchQuery, setSearchQuery, onGoHome }) {
  return (
    <header className="flex items-center justify-between px-4 py-2 bg-[#0f0f0f] sticky top-0 z-50">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <IconButton sx={{ color: 'white' }}>
          <Menu />
        </IconButton>
        <div className="flex items-center gap-1 cursor-pointer" onClick={onGoHome}>
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold text-xs">
            PF
          </div>
          <span className="text-xl font-semibold tracking-tighter text-white hidden sm:block">
            FloydTube
          </span>
        </div>
      </div>

      {/* Middle section - Search */}
      <div className="flex items-center flex-1 max-w-2xl px-8 hidden sm:flex">
        <div className="flex items-center w-full bg-[#121212] border border-[#303030] rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-white px-4 py-2 outline-none"
          />
          <button className="px-5 py-2 bg-[#222222] border-l border-[#303030] hover:bg-[#303030] transition-colors">
            <Search className="text-gray-400" />
          </button>
        </div>
        <IconButton sx={{ color: 'white', backgroundColor: '#181818', ml: 2 }}>
          <div className="w-6 h-6 rounded-full bg-[#303030] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
          </div>
        </IconButton>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-4">
        <IconButton sx={{ color: 'white' }} className="sm:hidden">
          <Search />
        </IconButton>
        <IconButton sx={{ color: 'white' }}>
          <VideoCall />
        </IconButton>
        <IconButton sx={{ color: 'white' }}>
          <Notifications />
        </IconButton>
        <IconButton sx={{ color: 'white' }}>
          <AccountCircle />
        </IconButton>
      </div>
    </header>
  );
}
