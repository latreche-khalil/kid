import React, { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import { storageService } from './services/storage/localStorage';
import { StudentProfile } from './types/student';
import { LESSONS_DATA } from './data/curriculum';
import { Header, MainTab } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/Home/HomePage';
import { ProgramPage } from './pages/Program/ProgramPage';
import { AdventureMap } from './pages/AdventureMap/AdventureMap';
import { ProjectsPage } from './pages/Projects/ProjectsPage';
import { ComponentsLibraryPage } from './pages/Components/ComponentsLibraryPage';
import { LessonPage } from './pages/Lesson/LessonPage';
import { SlidePart } from './components/presentation/types';
import { soundFx } from './services/sound/webAudio';
import {
  applyComponentsSeo,
  applyHomeSeo,
  applyLessonSeo,
  applyLessonsMapSeo,
  applyProgramSeo,
  applyProjectsSeo,
} from './services/seo/seoManager';

type AppView = MainTab | 'lesson';

interface RouteState {
  tab: AppView;
  week: number;
  part: SlidePart;
  month: number;
}

function parseInitialRoute(fallbackWeek: number): RouteState {
  if (typeof window === 'undefined') {
    return { tab: 'home', week: fallbackWeek, part: 'lesson', month: 1 };
  }

  const params = new URLSearchParams(window.location.search);
  const lessonParam = Number(params.get('lesson'));
  const partParam = params.get('part') === 'quiz' ? 'quiz' : 'lesson';
  const monthParam = Number(params.get('month'));
  const validMonth = monthParam >= 1 && monthParam <= 6 ? monthParam : 1;
  const pageParam = params.get('page');

  if (lessonParam >= 1 && lessonParam <= 24) {
    return { tab: 'lesson', week: lessonParam, part: partParam, month: validMonth };
  }
  if (pageParam === 'program') {
    return { tab: 'program', week: fallbackWeek, part: 'lesson', month: validMonth };
  }
  if (pageParam === 'lessons' || pageParam === 'map') {
    return { tab: 'map', week: fallbackWeek, part: 'lesson', month: validMonth };
  }
  if (pageParam === 'projects') {
    return { tab: 'projects', week: fallbackWeek, part: 'lesson', month: validMonth };
  }
  if (pageParam === 'components') {
    return { tab: 'components', week: fallbackWeek, part: 'lesson', month: validMonth };
  }

  // Backward-compatible hash deep links (#map, #lesson/3)
  const hash = window.location.hash;
  if (hash === '#map') {
    return { tab: 'map', week: fallbackWeek, part: 'lesson', month: 1 };
  }
  const hashLessonMatch = hash.match(/^#lesson\/(\d+)$/);
  if (hashLessonMatch) {
    const w = Number(hashLessonMatch[1]);
    if (w >= 1 && w <= 24) {
      return { tab: 'lesson', week: w, part: 'lesson', month: 1 };
    }
  }

  return { tab: 'home', week: fallbackWeek, part: 'lesson', month: 1 };
}

export const App: React.FC = () => {
  const [activeProfile, setActiveProfile] = useState<StudentProfile>(() =>
    storageService.getActiveProfile()
  );

  const initialRoute = parseInitialRoute(activeProfile?.progress?.currentWeek || 4);
  const [currentTab, setCurrentTab] = useState<AppView>(initialRoute.tab);
  const [selectedLessonWeek, setSelectedLessonWeek] = useState<number>(initialRoute.week);
  const [selectedLessonPart, setSelectedLessonPart] = useState<SlidePart>(initialRoute.part);
  const [selectedMapMonth, setSelectedMapMonth] = useState<number>(initialRoute.month);

  // Sync URL query parameters (crawlable + shareable) & dynamic SEO metadata
  useEffect(() => {
    let targetUrl = '/';
    if (currentTab === 'program') {
      targetUrl = '/?page=program';
      applyProgramSeo();
    } else if (currentTab === 'map') {
      targetUrl = '/?page=lessons';
      applyLessonsMapSeo();
    } else if (currentTab === 'projects') {
      targetUrl = '/?page=projects';
      applyProjectsSeo();
    } else if (currentTab === 'components') {
      targetUrl = '/?page=components';
      applyComponentsSeo();
    } else if (currentTab === 'lesson') {
      targetUrl =
        selectedLessonPart === 'quiz'
          ? `/?lesson=${selectedLessonWeek}&part=quiz`
          : `/?lesson=${selectedLessonWeek}`;
      const summary =
        LESSONS_DATA.find((l) => l.week === selectedLessonWeek) || LESSONS_DATA[0];
      applyLessonSeo(summary, selectedLessonPart);
    } else {
      applyHomeSeo();
    }

    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (currentFull !== targetUrl) {
      window.history.replaceState(null, '', targetUrl);
    }
  }, [currentTab, selectedLessonWeek, selectedLessonPart]);

  const refreshActiveProfile = () => {
    setActiveProfile(storageService.getActiveProfile());
  };

  const navigateTab = (tab: MainTab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (week: number, part: SlidePart = 'lesson') => {
    soundFx.playClick();
    setSelectedLessonWeek(week);
    setSelectedLessonPart(part);
    setCurrentTab('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMonthInMap = (month: number) => {
    setSelectedMapMonth(month);
    navigateTab('map');
  };

  const completedWeeks = activeProfile.progress.completedWeeks || [];

  return (
    <>
      <Toaster
        position="bottom-center"
        dir="rtl"
        richColors
        toastOptions={{
          style: { fontFamily: "'Cairo', 'Tajawal', sans-serif" },
        }}
      />

      {currentTab === 'lesson' ? (
        <LessonPage
          weekNumber={selectedLessonWeek}
          initialPart={selectedLessonPart}
          onBackToMap={() => navigateTab('map')}
          onSelectLesson={handleOpenLesson}
          onProgressUpdated={refreshActiveProfile}
        />
      ) : (
        <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-violet-200 selection:text-slate-900">
          <Header currentTab={currentTab} onTabChange={navigateTab} />

          <main className="flex-1 w-full">
            {currentTab === 'home' && (
              <HomePage
                activeProfile={activeProfile}
                onNavigateToProgram={() => navigateTab('program')}
                onNavigateToMap={() => navigateTab('map')}
                onNavigateToProjects={() => navigateTab('projects')}
                onNavigateToLesson={handleOpenLesson}
              />
            )}

            {currentTab === 'program' && (
              <ProgramPage
                completedWeeks={completedWeeks}
                onSelectLesson={handleOpenLesson}
                onOpenMonthInMap={handleOpenMonthInMap}
              />
            )}

            {currentTab === 'map' && (
              <AdventureMap
                activeProfile={activeProfile}
                initialMonth={selectedMapMonth}
                onSelectLesson={handleOpenLesson}
              />
            )}

            {currentTab === 'projects' && (
              <ProjectsPage onSelectLesson={handleOpenLesson} />
            )}

            {currentTab === 'components' && (
              <ComponentsLibraryPage onSelectLesson={handleOpenLesson} />
            )}
          </main>

          <Footer onNavigate={navigateTab} />
        </div>
      )}
    </>
  );
};

export default App;
