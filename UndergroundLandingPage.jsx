import React, { useState } from 'react';
import EventBoard from './EventBoard';

export default function UndergroundLandingPage() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Tonight', 'This Week', 'Free', 'Type'];

  const navItems = [
    { label: 'Feed', id: 'feed' },
    { label: 'Events', id: 'events', bold: true },
    { label: 'Collabs', id: 'collabs' },
    { label: 'Map', id: 'map' },
    { label: 'Profile', id: 'profile' }
  ];

  const handleNavClick = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-100 z-50">
        <div className="px-[48px] h-[64px] flex items-center">
          {/* Logo */}
          <div className="flex-1">
            <h1 className="font-['BIZ_UDPGothic'] font-bold text-[18px] leading-[normal] text-[#0a080f] whitespace-nowrap">
              Underground
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex gap-[48px] flex-1 justify-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-['BIZ_UDPGothic'] text-[12px] leading-[16px] transition-all whitespace-nowrap ${
                  activeSection === item.id
                    ? `${item.bold ? 'font-bold' : 'font-normal'} text-[#0a080f] border-b-2 border-[#0a080f] pb-[8px]`
                    : 'font-normal text-[#0a080f] opacity-70 hover:opacity-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex-1 flex justify-end items-center gap-[16px]">
            {/* + Post Button */}
            <button
              className="px-[21px] py-[8px] rounded-[12px] cursor-pointer transition-all hover:opacity-80"
              style={{
                background: 'linear-gradient(-14.0362deg, rgba(243, 168, 214, 0.15) 3.9465%, rgba(123, 92, 250, 0.15) 74.657%)'
              }}
            >
              <p className="font-['BIZ_UDPGothic'] font-normal text-[12px] leading-[16px] text-[#0a080f] whitespace-nowrap">
                + Post
              </p>
            </button>

            {/* Profile Icon */}
            <div className="w-[26px] h-[26px] bg-gradient-to-br from-[#f2a8d6] to-[#7b5cfa] rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-[64px]">
        {/* Home Section */}
        <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-white to-gray-50">
          <div className="max-w-7xl mx-auto px-[48px] text-center">
            <h2 className="font-['BIZ_UDPGothic'] font-bold text-[80px] leading-[96px] text-[#0a080f] mb-[24px]">
              Discover
            </h2>
            <p className="font-['BIZ_UDPGothic'] font-normal text-[24px] leading-[36px] text-[#828282] mb-[48px]">
              Find and join the most exciting events in your city
            </p>
            <button
              onClick={() => handleNavClick('events')}
              className="px-[32px] py-[16px] rounded-[12px] font-['BIZ_UDPGothic'] font-bold text-[14px] text-white transition-all hover:shadow-lg"
              style={{
                background: 'linear-gradient(-14.0362deg, rgba(243, 168, 214, 0.8) 3.9465%, rgba(123, 92, 250, 0.8) 74.657%)'
              }}
            >
              Explore Events
            </button>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-[80px] bg-white">
          <div className="px-[48px]">
            {/* Section Header */}
            <div className="mb-[60px]">
              <h2 className="font-['BIZ_UDPGothic'] font-bold text-[64px] leading-[77px] text-[#0a080f]">
                Event Board
              </h2>
              <p className="font-['BIZ_UDPGothic'] font-normal text-[18px] leading-[31px] text-[#828282] mt-[16px]">
                Browse upcoming events and find something exciting
              </p>
            </div>

            {/* Filters */}
            <div className="mb-[48px] flex gap-[104px] border-b border-gray-200 pb-[24px]">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`font-['BIZ_UDPGothic'] text-[18px] leading-[31px] transition-all pb-[8px] border-b-2 ${
                    activeFilter === filter
                      ? 'font-bold text-[#0a080f] border-b-[#0a080f]'
                      : 'font-normal text-[#0a080f] opacity-60 border-b-transparent hover:opacity-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Events Grid */}
            <div className="flex gap-[56px]">
              {/* Left Column - Event Cards */}
              <div className="flex flex-col gap-[208px] w-[640px]">
                {[1, 2, 3, 4, 5].map((index) => (
                  <div
                    key={index}
                    className="w-[640px] h-[224px] rounded-[8px] cursor-pointer transition-all hover:shadow-xl hover:-translate-y-2 group"
                    style={{ backgroundColor: 'rgba(10, 8, 15, 0.05)' }}
                  >
                    <div className="p-[24px] h-full flex flex-col justify-between">
                      <div>
                        <h3 className="font-['BIZ_UDPGothic'] font-bold text-[20px] leading-[31px] text-[#0a080f] mb-[8px] group-hover:text-[#7b5cfa] transition-colors">
                          Event {index}: Exciting Night Out
                        </h3>
                        <p className="font-['BIZ_UDPGothic'] font-normal text-[14px] leading-[24px] text-[#828282]">
                          {index % 2 === 0 ? 'Join us for an unforgettable evening with friends' : 'Experience amazing music and great vibes'}
                        </p>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-['BIZ_UDPGothic'] font-normal text-[12px] leading-[16px] text-[#828282]">
                          {['Tonight', 'This Week', 'This Week', 'Next Week', 'This Weekend'][index - 1]} •{' '}
                          {['Free', 'Paid', 'Free', 'Paid', 'Free'][index - 1]}
                        </span>
                        <span className="font-['BIZ_UDPGothic'] font-bold text-[12px] leading-[16px] text-[#7b5cfa] group-hover:text-[#f2a8d6] transition-colors">
                          View →
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column - Map Preview */}
              <div className="flex-1">
                <div
                  className="w-[464px] h-[701px] rounded-[8px] relative overflow-hidden shadow-lg"
                  style={{ backgroundColor: 'rgba(10, 8, 15, 0.05)' }}
                >
                  {/* Map Background */}
                  <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100" />

                  {/* Pink Event Location Dots */}
                  <div className="absolute w-[10px] h-[10px] rounded-[5px] bg-[#f2a8d6] shadow-md" style={{ left: '102px', top: '210px' }} />
                  <div className="absolute w-[10px] h-[10px] rounded-[5px] bg-[#f2a8d6] shadow-md" style={{ left: '232px', top: '260px' }} />
                  <div className="absolute w-[10px] h-[10px] rounded-[5px] bg-[#f2a8d6] shadow-md" style={{ left: '352px', top: '180px' }} />
                  <div className="absolute w-[10px] h-[10px] rounded-[5px] bg-[#f2a8d6] shadow-md" style={{ left: '132px', top: '350px' }} />

                  {/* Map Label */}
                  <div className="absolute bottom-[20px] left-0 right-0 flex justify-center">
                    <p className="font-['Inter'] font-normal text-[13px] leading-[normal] text-[#828282]">
                      [ Map preview ]
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feed Section */}
        <section id="feed" className="min-h-screen py-[80px] bg-gray-50">
          <div className="max-w-7xl mx-auto px-[48px]">
            <h2 className="font-['BIZ_UDPGothic'] font-bold text-[64px] leading-[77px] text-[#0a080f] mb-[48px]">
              Feed
            </h2>
            <div className="grid grid-cols-1 gap-[24px]">
              {[1, 2, 3].map((index) => (
                <div key={index} className="p-[24px] rounded-[12px] bg-white shadow-sm hover:shadow-md transition-all">
                  <p className="font-['BIZ_UDPGothic'] font-normal text-[14px] leading-[24px] text-[#828282]">
                    Latest updates and announcements coming soon...
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Collabs Section */}
        <section id="collabs" className="min-h-screen py-[80px] bg-white">
          <div className="max-w-7xl mx-auto px-[48px]">
            <h2 className="font-['BIZ_UDPGothic'] font-bold text-[64px] leading-[77px] text-[#0a080f] mb-[48px]">
              Collaborations
            </h2>
            <p className="font-['BIZ_UDPGothic'] font-normal text-[18px] leading-[31px] text-[#828282]">
              Partner with us to create amazing experiences...
            </p>
          </div>
        </section>

        {/* Map Section */}
        <section id="map" className="min-h-screen py-[80px] bg-gray-50">
          <div className="max-w-7xl mx-auto px-[48px]">
            <h2 className="font-['BIZ_UDPGothic'] font-bold text-[64px] leading-[77px] text-[#0a080f] mb-[48px]">
              Map View
            </h2>
            <div className="w-full h-[500px] rounded-[12px] bg-white shadow-lg flex items-center justify-center">
              <p className="font-['BIZ_UDPGothic'] font-normal text-[18px] leading-[31px] text-[#828282]">
                Interactive map coming soon...
              </p>
            </div>
          </div>
        </section>

        {/* Profile Section */}
        <section id="profile" className="min-h-screen py-[80px] bg-white">
          <div className="max-w-7xl mx-auto px-[48px]">
            <h2 className="font-['BIZ_UDPGothic'] font-bold text-[64px] leading-[77px] text-[#0a080f] mb-[48px]">
              Your Profile
            </h2>
            <div className="grid grid-cols-2 gap-[32px]">
              <div className="p-[32px] rounded-[12px] bg-gray-50">
                <p className="font-['BIZ_UDPGothic'] font-bold text-[18px] leading-[31px] text-[#0a080f] mb-[12px]">
                  Profile Settings
                </p>
                <p className="font-['BIZ_UDPGothic'] font-normal text-[14px] leading-[24px] text-[#828282]">
                  Manage your account information and preferences
                </p>
              </div>
              <div className="p-[32px] rounded-[12px] bg-gray-50">
                <p className="font-['BIZ_UDPGothic'] font-bold text-[18px] leading-[31px] text-[#0a080f] mb-[12px]">
                  Your Events
                </p>
                <p className="font-['BIZ_UDPGothic'] font-normal text-[14px] leading-[24px] text-[#828282]">
                  View events you've registered for and attended
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-[48px] bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-[48px]">
            <div className="flex justify-between items-center">
              <p className="font-['BIZ_UDPGothic'] font-bold text-[18px]">Underground</p>
              <p className="font-['BIZ_UDPGothic'] font-normal text-[12px] text-gray-400">
                © 2024 Underground. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
