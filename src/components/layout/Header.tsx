import React from 'react';
import { BookOpen, Home } from 'lucide-react';
import { CharacterAvatar } from '../characters/CharacterAvatars';
import { soundFx } from '../../services/sound/webAudio';

interface HeaderProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onTabChange }) => {
  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', icon: <Home className="w-4 h-4" /> },
    { id: 'map', labelAr: 'الحصص', icon: <BookOpen className="w-4 h-4" /> },
  ];

  return (
    <header
      className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-sky-100"
      role="banner"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              soundFx.playClick();
              onTabChange('home');
            }}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <CharacterAvatar character="robo" size="sm" />
            <span className="text-base sm:text-xl font-black text-slate-800 group-hover:text-sky-600 transition-colors">
              المبتكرون الصغار
            </span>
          </a>

          <nav className="flex items-center gap-2" aria-label="التنقل الرئيسي">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    onTabChange(item.id);
                  }}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-black transition-all ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-xs'
                      : 'bg-sky-50/70 text-slate-700 hover:bg-sky-100/80'
                  }`}
                >
                  {item.icon}
                  <span>{item.labelAr}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
