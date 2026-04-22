import React from 'react';
import { 
  Home, 
  Explore, 
  Subscriptions, 
  VideoLibrary, 
  History,
  OndemandVideo,
  WatchLater,
  ThumbUp
} from '@mui/icons-material';

const SidebarItem = ({ Icon, title, active, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex items-center px-4 py-3 cursor-pointer hover:bg-[#272727] rounded-lg transition-colors mx-2 ${active ? 'bg-[#272727]' : ''}`}
  >
    <Icon className="text-white mr-4" />
    <span className="text-sm font-medium">{title}</span>
  </div>
);

export default function Sidebar({ activeItem, onNavigate }) {
  const handleItemClick = (title) => {
    if (onNavigate) {
      onNavigate(title);
    }
  };

  return (
    <aside className="w-60 bg-[#0f0f0f] h-[calc(100vh-64px)] sticky top-16 overflow-y-auto hidden md:block py-3 custom-scrollbar">
      <div className="border-b border-[#3f3f3f] pb-3 mb-3">
        <SidebarItem Icon={Home} title="Home" active={activeItem === 'Home'} onClick={() => handleItemClick('Home')} />
        <SidebarItem Icon={Explore} title="Explore" active={activeItem === 'Explore'} onClick={() => handleItemClick('Explore')} />
        <SidebarItem Icon={Subscriptions} title="Subscriptions" active={activeItem === 'Subscriptions'} onClick={() => handleItemClick('Subscriptions')} />
      </div>
      
      <div className="border-b border-[#3f3f3f] pb-3 mb-3">
        <SidebarItem Icon={VideoLibrary} title="Library" active={activeItem === 'Library'} onClick={() => handleItemClick('Library')} />
        <SidebarItem Icon={History} title="History" active={activeItem === 'History'} onClick={() => handleItemClick('History')} />
        <SidebarItem Icon={OndemandVideo} title="Your Videos" active={activeItem === 'Your Videos'} onClick={() => handleItemClick('Your Videos')} />
        <SidebarItem Icon={WatchLater} title="Watch Later" active={activeItem === 'Watch Later'} onClick={() => handleItemClick('Watch Later')} />
        <SidebarItem Icon={ThumbUp} title="Liked Videos" active={activeItem === 'Liked Videos'} onClick={() => handleItemClick('Liked Videos')} />
      </div>

      <div className="px-6 py-2 text-xs text-[#aaa]">
        <p className="mb-2 hover:text-white cursor-pointer">About Press Copyright Contact us Creators</p>
        <p className="mb-2 hover:text-white cursor-pointer">Terms Privacy Policy & Safety</p>
        <p className="mt-4 text-[#717171]">© 2026 FloydTube LLC</p>
      </div>
    </aside>
  );
}
