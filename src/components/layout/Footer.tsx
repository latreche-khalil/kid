import React from 'react';
import { Shield } from 'lucide-react';
import { MainTab } from './Header';
import { soundFx } from '../../services/sound/webAudio';

interface FooterProps {
  onNavigate?: (tab: MainTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (tab: MainTab) => {
    soundFx.playClick();
    onNavigate?.(tab);
  };

  return (
    <footer className="bg-[#0B2341] text-white/80" role="contentinfo">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand Crest */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-[#13345D] border border-[#D4A024] flex items-center justify-center text-[#E5B43B]">
              <Shield className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-black text-white">المبتكرون الصغار</span>
              <span className="block text-[9px] tracking-[0.14em] text-[#E5B43B] uppercase" dir="ltr">
                YOUNG INNOVATORS ACADEMY
              </span>
            </div>
          </div>
          <p className="text-xs text-white/65 leading-relaxed max-w-xs">
            أكاديمية عملية متكاملة لتعليم الأطفال الإلكترونيات، البرمجة، الروبوتات، والذكاء الاصطناعي من المرحلة التأسيسية حتى بناء روبوت ذكي.
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider text-[#E5B43B]">روابط سريعة</h3>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <button type="button" onClick={() => go('home')} className="hover:text-white transition-colors cursor-pointer">
                الرئيسية
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('program')} className="hover:text-white transition-colors cursor-pointer">
                البرنامج الأكاديمي (5 مراحل)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('map')} className="hover:text-white transition-colors cursor-pointer">
                الحصص التفاعلية
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('projects')} className="hover:text-white transition-colors cursor-pointer">
                معرض المشاريع
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Learning Resources */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider text-[#E5B43B]">المختبر والموارد</h3>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <button type="button" onClick={() => go('components')} className="hover:text-white transition-colors cursor-pointer">
                مكتبة المكونات الإلكترونية (31)
              </button>
            </li>
            <li className="text-white/60">Arduino UNO R3 • C++</li>
            <li className="text-white/60">Raspberry Pi • Python</li>
            <li className="text-white/60">AI &amp; Computer Vision</li>
          </ul>
        </div>

        {/* Col 4: Academy Motto */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider text-[#E5B43B]">رسالة الأكاديمية</h3>
          <p className="text-xs text-white/75 leading-relaxed font-medium" dir="ltr">
            &ldquo;I have an idea. I can design it, build it, program it, and make it intelligent.&rdquo;
          </p>
          <p className="text-[11px] text-white/55">
            مخصّصة للأطفال من 8 إلى 14 سنة • عرض تفاعلي جاهز للحصص الحضورية.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/50">
          <span>© 2026 أكاديمية المبتكرون الصغار. جميع الحقوق محفوظة.</span>
          <span dir="ltr">Young Innovators STEM &amp; AI Robotics Academy</span>
        </div>
      </div>
    </footer>
  );
};
