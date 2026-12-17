import React, { useEffect, useState } from 'react';
import { storageService } from './services/storage/localStorage';
import { StudentProfile } from './types/student';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/Home/HomePage';
import { AdventureMap } from './pages/AdventureMap/AdventureMap';
import { LessonPage } from './pages/Lesson/LessonPage';
import { SlidePart } from './components/presentation/types';
import { soundFx } from './services/sound/webAudio';

const BASE_TITLE = 'المبتكرون الصغار';

export const App: React.FC = () => {
  const [activeProfile, setActiveProfile] = useState<StudentProfile>(() =>
    storageService.getActiveProfile()
  );
  const [currentTab, setCurrentTab] = useState<'home' | 'map' | 'lesson'>('home');
  const [selectedLessonWeek, setSelectedLessonWeek] = useState<number>(() => {
    const active = storageService.getActiveProfile();
    return active?.progress?.currentWeek || 1;
  });
  const [selectedLessonPart, setSelectedLessonPart] = useState<SlidePart>('lesson');

  useEffect(() => {
    const titles: Record<string, string> = {
      home: BASE_TITLE,
      map: `الحصص — ${BASE_TITLE}`,
      lesson: `الحصة ${selectedLessonWeek} — ${BASE_TITLE}`,
    };
    document.title = titles[currentTab] || BASE_TITLE;
  }, [currentTab, selectedLessonWeek]);

  const refreshActiveProfile = () => {
    setActiveProfile(storageService.getActiveProfile());
  };

  const handleOpenLesson = (week: number, part: SlidePart = 'lesson') => {
    soundFx.playClick();
    setSelectedLessonWeek(week);
    setSelectedLessonPart(part);
    setCurrentTab('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Full distraction-free slide deck when presenting a lesson
  if (currentTab === 'lesson') {
    return (
      <LessonPage
        weekNumber={selectedLessonWeek}
        initialPart={selectedLessonPart}
        onBackToMap={() => setCurrentTab('map')}
        onSelectLesson={handleOpenLesson}
        onProgressUpdated={refreshActiveProfile}
      />
    );
  }

  return (
    <div className="min-h-screen bg-kid-canvas text-slate-800 flex flex-col font-sans selection:bg-sky-200 selection:text-slate-900">
      <Header
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab as 'home' | 'map');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {currentTab === 'home' && (
          <HomePage
            activeProfile={activeProfile}
            onNavigateToMap={() => {
              setCurrentTab('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToLesson={handleOpenLesson}
          />
        )}

        {currentTab === 'map' && (
          <AdventureMap
            activeProfile={activeProfile}
            onSelectLesson={handleOpenLesson}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
