import React from 'react';
import { BookOpen, Cpu, GraduationCap, Shield } from 'lucide-react';
import { soundFx } from '../../services/sound/webAudio';

export type MainTab = 'home' | 'program' | 'map' | 'projects' | 'components';

interface HeaderProps {
  currentTab: MainTab;
  onTabChange: (tab: MainTab) => void;
}

const NAV_ITEMS: { id: MainTab; labelAr: string }[] = [
  { id: 'home', labelAr: 'الرئيسية' },
  { id: 'program', labelAr: 'البرنامج الأكاديمي' },
  { id: 'map', labelAr: 'الحصص' },
  { id: 'projects', labelAr: 'المشاريع' },
  { id: 'components', labelAr: 'مكتبة المكونات' },
];

export const Header: React.FC<HeaderProps> = ({ currentTab, onTabChange }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_0_#E5E7EB]" role="banner">
      {/* 1. Slim Prestige Navy Top Utility Bar (Bright Future Reference) */}
      <div className="bg-[#0B2341] text-white/85 text-[11px] sm:text-xs font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#E5B43B] shrink-0" />
              <span>أكاديمية الروبوتات والذكاء الاصطناعي للأطفال (8–14 سنة)</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onTabChange('map');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#E5B43B] transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#E5B43B]" />
              <span>بوابة الحصص</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onTabChange('components');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#E5B43B] transition-colors cursor-pointer"
            >
              <Cpu className="w-3.5 h-3.5 text-[#E5B43B]" />
              <span>دليل المكونات</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Pure-White Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Prestige Crest Emblem + Academy Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            soundFx.playClick();
            onTabChange('home');
          }}
          className="inline-flex items-center gap-3 group shrink-0"
        >
          <span className="relative w-10 h-10 rounded-lg bg-[#0B2341] border-2 border-[#D4A024] flex items-center justify-center text-[#E5B43B] shadow-xs">
            <Shield className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-black text-[#0B2341] tracking-tight">
              المبتكرون الصغار
            </span>
            <span
              className="block text-[9px] sm:text-[10px] font-bold tracking-[0.14em] text-[#9A7214] uppercase"
              dir="ltr"
            >
              YOUNG INNOVATORS ACADEMY
            </span>
          </div>
        </a>

        {/* Clean Flat Center Navigation with Crisp Gold Active Underline */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="التنقل الرئيسي"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onTabChange(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0B2341]'
                    : 'text-slate-600 hover:text-[#0B2341]'
                }`}
              >
                {item.labelAr}
                {isActive && (
                  <span className="absolute bottom-0 right-3.5 left-3.5 h-[2.5px] bg-[#D4A024] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Signature Warm Gold Primary CTA Button */}
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            onTabChange('map');
          }}
          className="px-4 sm:px-5 py-2.5 rounded-md bg-[#E0AE2C] hover:bg-[#C9971A] text-[#0B2341] font-black text-xs sm:text-sm transition-colors shrink-0 cursor-pointer"
        >
          ابدأ التعلّم
        </button>
      </div>

      {/* Mobile Compact Horizontal Nav Strip */}
      <nav
        className="lg:hidden border-t border-slate-100 bg-[#FAFAFA] px-4 py-1.5 flex items-center gap-1 overflow-x-auto"
        aria-label="التنقل على الهاتف"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundFx.playClick();
                onTabChange(item.id);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[#0B2341] text-white'
                  : 'text-slate-600 hover:text-[#0B2341]'
              }`}
            >
              {item.labelAr}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
