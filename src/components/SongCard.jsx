import React from 'react';

export default function SongCard({ song, onClick }) {
  return (
    <div className="flex flex-col gap-2 cursor-pointer group" onClick={() => onClick(song)}>
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-xl overflow-hidden">
        <img 
          src={song.thumbnail} 
          alt={song.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {song.duration || '4:20'}
        </div>
      </div>
      
      {/* Video Info */}
      <div className="flex gap-3 mt-2">
        <img 
          src={song.channelAvatar} 
          alt={song.channelName} 
          className="w-9 h-9 rounded-full object-cover mt-1"
        />
        <div className="flex flex-col">
          <h3 className="text-sm font-semibold text-white line-clamp-2 leading-tight mb-1">
            {song.title}
          </h3>
          <p className="text-[#aaaaaa] text-xs hover:text-white transition-colors">
            {song.channelName}
          </p>
          <div className="text-[#aaaaaa] text-xs flex items-center">
            <span>{song.views}</span>
            <span className="mx-1">•</span>
            <span>{song.timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
