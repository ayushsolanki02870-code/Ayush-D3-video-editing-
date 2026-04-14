/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Toolbar } from './components/Editor/Toolbar';
import { Sidebar } from './components/Editor/Sidebar';
import { Preview } from './components/Editor/Preview';
import { Timeline } from './components/Editor/Timeline';
import { useEditor } from './hooks/useEditor';
import { TooltipProvider } from './components/ui/tooltip';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const { 
    state, 
    togglePlay, 
    seek, 
    selectClip, 
    updateClip, 
    addClip, 
    deleteClip 
  } = useEditor();

  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen w-screen bg-background text-foreground select-none">
        <Toolbar />
        
        <main className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Section: Preview and Assets */}
            <div className="flex-1 flex p-4 gap-4 min-h-0">
              <div className="flex-1 min-w-0">
                <Preview 
                  state={state} 
                  onPlayPause={togglePlay} 
                  onSeek={seek} 
                />
              </div>
            </div>

            {/* Bottom Section: Timeline */}
            <div className="h-1/3 min-h-[240px]">
              <Timeline 
                state={state} 
                onSeek={seek} 
                onSelectClip={selectClip}
                onUpdateClip={updateClip}
                onDeleteClip={deleteClip}
              />
            </div>
          </div>

          <Sidebar 
            state={state} 
            onUpdateClip={updateClip} 
            onAddClip={addClip}
          />
        </main>
        
        <Toaster theme="dark" position="top-center" />
      </div>
    </TooltipProvider>
  );
}

