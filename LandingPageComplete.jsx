import React, { useState } from 'react';

const imgImage1 = "http://localhost:3845/assets/d8d9ca91e50455d6ce0e637d25c83fd87665ffe6.png";

export default function UndergroundApp() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigation = (page) => {
    setCurrentPage(page);
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Header Component
  const Header = () => (
    <div className="absolute h-[32px] left-[48px] right-[48px] top-[24px]" data-name="Header 2" data-node-id="8:683">
      <div className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Bold',sans-serif] justify-center leading-[0] left-0 not-italic text-[18px] text-[color:var(--color-2,#0a080f)] top-[16px] whitespace-nowrap cursor-pointer" onClick={() => handleNavigation('home')}>
        <p className="leading-[normal]">Underground</p>
      </div>
      <div className="absolute contents left-[1172px] top-0" data-node-id="I8:683;9:1176">
        <div className="absolute h-[32px] left-[1172px] rounded-[12px] top-0 w-[128px]" data-name="Rectangle" data-node-id="I8:683;8:463" style={{ backgroundImage: "linear-gradient(-14.0362deg, rgba(243, 168, 214, 0.15) 3.9465%, rgba(123, 92, 250, 0.15) 74.657%)" }} />
        <div className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] justify-center leading-[0] left-[1214px] not-italic text-[12px] text-[color:var(--color-2,#0a080f)] top-[16px] whitespace-nowrap" data-node-id="I8:683;8:464">
          <p className="leading-[16px]">+ Post</p>
        </div>
      </div>
      <div
        className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] justify-center leading-[0] left-[323px] not-italic text-[12px] text-[color:var(--color-2,#0a080f)] top-[16px] whitespace-nowrap cursor-pointer hover:opacity-70"
        onClick={() => handleNavigation('feed')}
      >
        <p className="leading-[16px]">Feed</p>
      </div>
      <div
        className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Bold',sans-serif] justify-center leading-[0] left-[457px] not-italic text-[12px] text-[color:var(--color-2,#0a080f)] top-[16px] whitespace-nowrap cursor-pointer hover:opacity-70"
        onClick={() => handleNavigation('events')}
      >
        <p className="leading-[16px]">Events</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] justify-center leading-[0] left-[602px] not-italic text-[12px] text-[color:var(--color-2,#0a080f)] top-[16px] whitespace-nowrap cursor-pointer hover:opacity-70">
        <p className="leading-[16px]">Collabs</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] justify-center leading-[0] left-[752px] not-italic text-[12px] text-[color:var(--color-2,#0a080f)] top-[16px] whitespace-nowrap cursor-pointer hover:opacity-70">
        <p className="leading-[16px]">Map</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] justify-center leading-[0] left-[881px] not-italic text-[12px] text-[color:var(--color-2,#0a080f)] top-[16px] whitespace-nowrap cursor-pointer hover:opacity-70">
        <p className="leading-[16px]">Profile</p>
      </div>
      <div className="absolute left-[1318px] size-[26px] top-[3px]" data-name="image 1" data-node-id="I8:683;9:1167">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );

  // Event Board Page
  const EventBoardPage = () => (
    <div className="bg-white relative w-full min-h-screen" data-name="04 · Event Board" data-node-id="5:569">
      <div className="absolute bg-[rgba(10,8,15,0.05)] h-[701px] left-[816px] top-[400px] w-[464px]" data-name="Rectangle" data-node-id="5:673" />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[1007px] not-italic text-[13px] text-[color:var(--color,#828282)] top-[718px] whitespace-nowrap" data-node-id="5:724">
        [ Map preview ]
      </p>
      <div className="absolute bg-[rgba(10,8,15,0.05)] h-[224px] left-[160px] top-[400px] w-[640px]" data-name="Rectangle" data-node-id="5:683" />
      <div className="absolute bg-[rgba(10,8,15,0.05)] h-[224px] left-[160px] top-[632px] w-[640px]" data-name="Rectangle" data-node-id="17:329" />
      <div className="absolute bg-[rgba(10,8,15,0.05)] h-[224px] left-[160px] top-[864px] w-[640px]" data-name="Rectangle" data-node-id="8:733" />
      <div className="absolute bg-[rgba(10,8,15,0.05)] h-[224px] left-[160px] top-[1096px] w-[640px]" data-name="Rectangle" data-node-id="8:734" />
      <div className="absolute bg-[rgba(10,8,15,0.05)] h-[224px] left-[160px] top-[1328px] w-[640px]" data-name="Rectangle" data-node-id="8:735" />
      <div className="absolute contents leading-[0] left-[160px] not-italic text-[color:var(--color-2,#0a080f)] top-[328px]" data-node-id="8:674">
        <div className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Bold',sans-serif] justify-center left-[160px] size-[32px] text-[20px] top-[344px]" data-node-id="8:675">
          <p className="leading-[31px]">All</p>
        </div>
        <div className="absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] inset-[19.74%_41.46%_78.34%_53.19%] justify-center text-[18px]" data-node-id="8:676">
          <p className="leading-[31px]">Tonight</p>
        </div>
        <div className="absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] inset-[19.74%_28.82%_78.34%_64.1%] justify-center text-[18px]" data-node-id="8:677">
          <p className="leading-[31px]">This Week</p>
        </div>
        <div className="absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] inset-[19.74%_20.14%_78.34%_76.74%] justify-center text-[18px]" data-node-id="8:678">
          <p className="leading-[31px]">Free</p>
        </div>
        <div className="absolute flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] inset-[19.74%_11.11%_78.34%_85.49%] justify-center text-[18px]" data-node-id="8:679">
          <p className="leading-[31px]">Type</p>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['BIZ_UDPGothic:Bold',sans-serif] justify-center leading-[0] left-[160px] not-italic text-[64px] text-[color:var(--color-2,#0a080f)] top-[176.5px] w-[512px]" data-node-id="8:681">
        <p className="leading-[77px]">Event Board</p>
      </div>
      <Header />
      <div className="absolute bg-[var(--color-7,#f2a8d6)] left-[918px] rounded-[5px] size-[10px] top-[610px]" data-name="Rectangle" data-node-id="9:693" />
      <div className="absolute bg-[var(--color-7,#f2a8d6)] left-[1048px] rounded-[5px] size-[10px] top-[660px]" data-name="Rectangle" data-node-id="9:694" />
      <div className="absolute bg-[var(--color-7,#f2a8d6)] left-[1168px] rounded-[5px] size-[10px] top-[580px]" data-name="Rectangle" data-node-id="9:695" />
      <div className="absolute bg-[var(--color-7,#f2a8d6)] left-[948px] rounded-[5px] size-[10px] top-[750px]" data-name="Rectangle" data-node-id="9:696" />
    </div>
  );

  // Feed Page
  const FeedPage = () => (
    <div className="bg-white w-full min-h-screen">
      <Header />
      <div className="pt-[80px] px-[160px]">
        <div className="-translate-y-1/2 flex flex-col font-['BIZ_UDPGothic:Bold',sans-serif] justify-center leading-[0] not-italic text-[64px] text-[color:var(--color-2,#0a080f)] w-[512px]">
          <p className="leading-[77px]">Feed</p>
        </div>

        <div className="mt-[60px] space-y-[32px]">
          {[1, 2, 3, 4, 5].map((index) => (
            <div key={index} className="bg-[rgba(10,8,15,0.05)] rounded-[8px] p-[32px]">
              <div className="flex flex-col font-['BIZ_UDPGothic:Bold',sans-serif] text-[18px] text-[color:var(--color-2,#0a080f)] mb-[12px]">
                <p className="leading-[31px]">Post {index}</p>
              </div>
              <div className="flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] text-[14px] text-[color:var(--color,#828282)]">
                <p className="leading-[24px]">Discover exciting updates and announcements from the Underground community. Stay connected with the latest events and news.</p>
              </div>
              <div className="mt-[16px] flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] text-[12px] text-[color:var(--color,#828282)]">
                <p className="leading-[16px]">2 hours ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Home Page
  const HomePage = () => (
    <div className="bg-white w-full min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center px-[160px] pt-[80px]">
        <div className="text-center">
          <div className="-translate-y-1/2 flex flex-col font-['BIZ_UDPGothic:Bold',sans-serif] justify-center leading-[0] not-italic text-[80px] text-[color:var(--color-2,#0a080f)] mb-[40px]">
            <p className="leading-[96px]">Welcome to Underground</p>
          </div>
          <div className="flex flex-col font-['BIZ_UDPGothic:Regular',sans-serif] text-[24px] text-[color:var(--color,#828282)] mb-[48px] max-w-[600px] mx-auto">
            <p className="leading-[36px]">Discover amazing events and connect with your community</p>
          </div>
          <button
            onClick={() => handleNavigation('events')}
            className="px-[32px] py-[16px] rounded-[12px] font-['BIZ_UDPGothic:Bold',sans-serif] text-[14px] text-white hover:opacity-90 transition-opacity"
            style={{ background: 'linear-gradient(-14.0362deg, rgba(243, 168, 214, 0.8) 3.9465%, rgba(123, 92, 250, 0.8) 74.657%)' }}
          >
            Explore Events
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white">
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'events' && <EventBoardPage />}
      {currentPage === 'feed' && <FeedPage />}
    </div>
  );
}
