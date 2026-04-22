import React, { useState, useEffect } from 'react';
import SongCard from './SongCard';

const API_URL = 'https://song-api-1-6r10.onrender.com/mandap/songs'; // ← your API URL

export default function VideoGrid({ onSongSelect, searchQuery = '' }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => { setSongs(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.channelName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return (
    <div className="flex-1 flex items-center justify-center bg-[#0f0f0f] text-white">
      Loading songs...
    </div>
  );

  return (
    <div className="flex-1 p-6 bg-[#0f0f0f] min-h-[calc(100vh-64px)] overflow-y-auto">
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
        {['All', 'Music', 'Live', 'OPM', 'Eraserheads', '90s Rock', 'Recently uploaded'].map((cat, i) => (
          <button key={i} className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${i === 0 ? 'bg-white text-black font-medium' : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'}`}>
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
        {filteredSongs.length > 0 ? (
          filteredSongs.map(song => (
            <SongCard key={song.id} song={song} onClick={onSongSelect} />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-400 mt-10">
            No results found for "{searchQuery}"
          </div>
        )}
      </div>
    </div>
  );
}
