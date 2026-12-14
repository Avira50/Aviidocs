import { useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { CategoryView } from './components/CategoryView';
import { ProgressModal } from './components/ProgressModal';
import { RoadmapModal } from './components/RoadmapModal';
import { Sidebar } from './components/Sidebar';
import { ToolStudyGuide } from './components/ToolStudyGuide';
import { TopNav } from './components/TopNav';
import { WelcomeBanner } from './components/WelcomeBanner';
import {
  findCoreToolById,
  getAdjacentCategories,
  getAdjacentCoreTools,
  getCategoryContent,
  getCategoryMeta,
  GlobalSearchResult,
} from './data';
import { TOTAL_CORE_TOOLS } from './data/categories';
import { useLocalProgress } from './hooks/useLocalProgress';
import { CoreTool } from './types/kali';

export default function App() {
  const {
    progress,
    language,
    setLanguage,
    welcomeHidden,
    hideWelcome,
    showWelcome,
    togglePracticed,
    markPracticed,
    toggleBookmarked,
    toggleRoadmapDay,
    resetProgress,
  } = useLocalProgress();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('cat0-linux');
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [roadmapOpen, setRoadmapOpen] = useState<boolean>(false);
  const [progressOpen, setProgressOpen] = useState<boolean>(false);

  const activeCategory = getCategoryMeta(selectedCategoryId);
  const activeContent = getCategoryContent(selectedCategoryId);
  const activeTool: CoreTool | undefined = selectedToolId
    ? findCoreToolById(selectedToolId)
    : undefined;
  const adjacentTools = activeTool
    ? getAdjacentCoreTools(activeTool.id)
    : null;
  const adjacentCategories = getAdjacentCategories(selectedCategoryId);

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setSelectedToolId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCoreTool = (tool: CoreTool) => {
    setSelectedCategoryId(tool.categoryId);
    setSelectedToolId(tool.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartLinuxBasics = () => {
    const firstLinuxGuide = findCoreToolById('ls');
    if (firstLinuxGuide) {
      handleSelectCoreTool(firstLinuxGuide);
    } else {
      handleSelectCategory('cat0-linux');
    }
  };

  const handleOpenWelcome = () => {
    showWelcome();
    setSelectedCategoryId('cat0-linux');
    setSelectedToolId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (result: GlobalSearchResult) => {
    setSelectedCategoryId(result.categoryId);
    if (result.kind === 'core') {
      setSelectedToolId(result.id);
    } else {
      setSelectedToolId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRoadmapJump = (toolCommand: string, categoryId: string) => {
    const found = findCoreToolById(toolCommand);
    if (found) {
      setSelectedCategoryId(found.categoryId);
      setSelectedToolId(found.id);
    } else {
      setSelectedCategoryId(categoryId);
      setSelectedToolId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProgressJump = (
    toolId: string,
    categoryId: string,
    isCore: boolean
  ) => {
    setSelectedCategoryId(categoryId);
    setSelectedToolId(isCore ? toolId : null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
      <TopNav
        language={language}
        onLanguageChange={setLanguage}
        practicedCount={progress.practicedToolIds.length}
        totalTrackedCoreTools={TOTAL_CORE_TOOLS}
        bookmarkedCount={progress.bookmarkedToolIds.length}
        onOpenRoadmap={() => setRoadmapOpen(true)}
        onOpenProgress={() => setProgressOpen(true)}
        onToggleMobileSidebar={() => setMobileSidebarOpen((v) => !v)}
        onSelectSearchResult={handleSelectSearchResult}
        onGoHome={() => {
          setSelectedCategoryId('cat0-linux');
          setSelectedToolId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <div className="flex flex-1 min-h-0">
        <Sidebar
          selectedCategoryId={selectedCategoryId}
          isWelcomeActive={
            !activeTool && selectedCategoryId === 'cat0-linux' && !welcomeHidden
          }
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          language={language}
          practicedCount={progress.practicedToolIds.length}
          bookmarkedCount={progress.bookmarkedToolIds.length}
          onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onSelectCategory={handleSelectCategory}
          onOpenWelcome={handleOpenWelcome}
          onOpenProgress={() => setProgressOpen(true)}
        />

        <main className="flex-1 min-w-0 bg-[#09090B]">
          {activeTool && adjacentTools ? (
            <ToolStudyGuide
              tool={activeTool}
              category={getCategoryMeta(activeTool.categoryId)}
              language={language}
              isPracticed={progress.practicedToolIds.includes(activeTool.id)}
              isBookmarked={progress.bookmarkedToolIds.includes(activeTool.id)}
              prevTool={adjacentTools.prevTool}
              nextTool={adjacentTools.nextTool}
              guidePosition={{
                current: adjacentTools.currentIndex + 1,
                total: adjacentTools.totalTools,
              }}
              onBack={() => setSelectedToolId(null)}
              onNavigateTool={handleSelectCoreTool}
              onTogglePracticed={togglePracticed}
              onMarkPracticed={markPracticed}
              onToggleBookmarked={toggleBookmarked}
            />
          ) : (
            <>
              {selectedCategoryId === 'cat0-linux' && (
                <WelcomeBanner
                  language={language}
                  hidden={welcomeHidden}
                  onHide={hideWelcome}
                  onShow={showWelcome}
                  onStartLinuxBasics={handleStartLinuxBasics}
                  onOpenRoadmap={() => setRoadmapOpen(true)}
                />
              )}
              <CategoryView
                category={activeCategory}
                content={activeContent}
                language={language}
                practicedToolIds={progress.practicedToolIds}
                bookmarkedToolIds={progress.bookmarkedToolIds}
                prevCategory={adjacentCategories.prevCategory}
                nextCategory={adjacentCategories.nextCategory}
                onSelectCoreTool={handleSelectCoreTool}
                onToggleBookmark={toggleBookmarked}
                onJumpToPopulatedCategory={handleSelectCategory}
              />
            </>
          )}
        </main>
      </div>

      <RoadmapModal
        open={roadmapOpen}
        language={language}
        completedDays={progress.completedRoadmapDays}
        onClose={() => setRoadmapOpen(false)}
        onToggleDay={toggleRoadmapDay}
        onJumpToToolOrCategory={handleRoadmapJump}
      />

      <ProgressModal
        open={progressOpen}
        language={language}
        progress={progress}
        onClose={() => setProgressOpen(false)}
        onJumpToTool={handleProgressJump}
        onResetProgress={resetProgress}
      />

      <SpeedInsights />
    </div>
  );
}
