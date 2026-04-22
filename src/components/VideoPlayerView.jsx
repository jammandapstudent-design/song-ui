import React from 'react';
import { ThumbUp, ThumbDown, Share, Download, MoreHoriz } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { songs } from '../data/songs';

// Extract the YouTube video ID from a full watch URL
function getYouTubeId(url) {
  const match = url.match(/[?&]v=([^&#]+)/);
  return match ? match[1] : '';
}

export default function VideoPlayerView({ song, onSongSelect }) {
  const recommendedSongs = songs.filter(s => s.id !== song.id);
  const videoId = getYouTubeId(song.url);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  return (
    <div className="flex-1 overflow-y-auto bg-[#0f0f0f] text-white">
      <div className="max-w-[1800px] mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        
        {/* Left Column - Main Video */}
        <div className="flex-1 min-w-0">
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-black mb-4">
            <iframe
              key={videoId}
              src={embedUrl}
              title={song.title}
              width="100%"
              height="100%"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ border: 'none', display: 'block' }}
            />
          </div>
          
          <h1 className="text-xl font-bold mb-3">{song.title}</h1>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Channel Info */}
            <div className="flex items-center gap-3">
              <img 
                src={song.channelAvatar} 
                alt={song.channelName} 
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-semibold text-[15px]">{song.channelName}</h3>
                <p className="text-xs text-[#aaaaaa]">36.8M subscribers</p>
              </div>
              <button className="bg-white text-black px-4 py-2 rounded-full font-medium text-sm ml-4 hover:bg-gray-200 transition-colors">
                Subscribe
              </button>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              <div className="flex bg-[#272727] rounded-full overflow-hidden">
                <button className="flex items-center gap-2 px-4 py-2 hover:bg-[#3f3f3f] transition-colors border-r border-[#3f3f3f]">
                  <ThumbUp className="text-[20px]" /> <span className="text-sm font-medium">1.2M</span>
                </button>
                <button className="px-4 py-2 hover:bg-[#3f3f3f] transition-colors">
                  <ThumbDown className="text-[20px]" />
                </button>
              </div>
              
              <button className="flex items-center gap-2 px-4 py-2 bg-[#272727] rounded-full hover:bg-[#3f3f3f] transition-colors">
                <Share className="text-[20px]" /> <span className="text-sm font-medium">Share</span>
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 bg-[#272727] rounded-full hover:bg-[#3f3f3f] transition-colors hidden md:flex">
                <Download className="text-[20px]" /> <span className="text-sm font-medium">Download</span>
              </button>
              
              <button className="w-10 h-10 flex items-center justify-center bg-[#272727] rounded-full hover:bg-[#3f3f3f] transition-colors">
                <MoreHoriz />
              </button>
            </div>
          </div>

          {/* Description Box */}
          <div className="bg-[#272727] rounded-xl p-3 mt-4 text-sm hover:bg-[#3f3f3f] transition-colors cursor-pointer">
            <div className="font-medium mb-1">
              {song.views} • {song.timestamp}
            </div>
            <p className="text-[#aaaaaa] line-clamp-2">
              Provided to YouTube by {song.channelName}
              <br/><br/>
              Enjoy the music of {song.channelName}! This is a mock description for the YouTube clone.
            </p>
          </div>
        </div>

        {/* Right Column - Recommendations */}
        <div className="w-full lg:w-[350px] xl:w-[400px] flex-shrink-0 flex flex-col gap-3">
          {recommendedSongs.map(recSong => (
            <div 
              key={recSong.id} 
              className="flex gap-2 cursor-pointer group"
              onClick={() => onSongSelect(recSong)}
            >
              <div className="w-[168px] h-[94px] flex-shrink-0 relative rounded-lg overflow-hidden">
                <img 
                  src={recSong.thumbnail} 
                  alt={recSong.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded font-medium">
                  {recSong.duration || '5:12'}
                </div>
              </div>
              <div className="flex flex-col flex-1 min-w-0 pr-6 relative">
                <h3 className="text-sm font-medium text-white line-clamp-2 leading-tight mb-1 group-hover:text-blue-400">
                  {recSong.title}
                </h3>
                <p className="text-xs text-[#aaaaaa] mb-0.5">{recSong.channelName}</p>
                <p className="text-xs text-[#aaaaaa]">{recSong.views} • {recSong.timestamp}</p>
                
                <IconButton 
                  size="small" 
                  sx={{ color: 'white', position: 'absolute', top: 0, right: -8, opacity: 0 }} 
                  className="group-hover:opacity-100"
                >
                  <MoreHoriz fontSize="small" />
                </IconButton>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
