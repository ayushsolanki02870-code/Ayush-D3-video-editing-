import React, { useRef } from 'react';
import { EditorState, VideoClip } from '../../types';
import { motion } from 'framer-motion';
import { Scissors, Trash2, Copy, Layers } from 'lucide-react';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';

interface TimelineProps {
  state: EditorState;
  onSeek: (time: number) => void;
  onSelectClip: (id: string | null) => void;
  onUpdateClip: (clip: VideoClip) => void;
  onDeleteClip: (id: string) => void;
}

export const Timeline: React.FC<TimelineProps> = ({ 
  state, 
  onSeek, 
  onSelectClip, 
  onUpdateClip,
  onDeleteClip 
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const PIXELS_PER_SECOND = 40 * state.zoom;

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + timelineRef.current.scrollLeft;
    onSeek(x / PIXELS_PER_SECOND);
  };

  const tracks = [0, 1, 2]; // 3 tracks for now

  return (
    <div className="h-full flex flex-col bg-black/40 glass border-t border-white/5">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-black/20">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-xs gap-2 text-white/60">
            <Scissors className="w-3 h-3" /> Split
          </Button>
          <Button variant="ghost" size="sm" className="text-xs gap-2 text-white/60">
            <Copy className="w-3 h-3" /> Duplicate
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-xs gap-2 text-destructive/60 hover:text-destructive"
            onClick={() => state.selectedClipId && onDeleteClip(state.selectedClipId)}
          >
            <Trash2 className="w-3 h-3" /> Delete
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-white/20" />
          <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold">Timeline v1.0</span>
        </div>
      </div>

      <ScrollArea className="flex-1" orientation="horizontal">
        <div 
          ref={timelineRef}
          className="relative min-w-full h-full timeline-grid cursor-crosshair"
          style={{ width: state.duration * PIXELS_PER_SECOND + 200 }}
          onClick={handleTimelineClick}
        >
          {/* Time Markers */}
          <div className="h-6 border-b border-white/5 flex items-end">
            {Array.from({ length: Math.ceil(state.duration) + 1 }).map((_, i) => (
              <div 
                key={i} 
                className="absolute text-[9px] text-white/20 font-mono border-l border-white/10 h-2 pl-1"
                style={{ left: i * PIXELS_PER_SECOND }}
              >
                {i}s
              </div>
            ))}
          </div>

          {/* Tracks */}
          <div className="relative py-2">
            {tracks.map(trackIndex => (
              <div key={trackIndex} className="h-16 border-b border-white/5 relative group">
                <div className="absolute -left-12 top-0 bottom-0 w-12 flex items-center justify-center text-[10px] text-white/10 font-bold rotate-180 [writing-mode:vertical-lr]">
                  TRACK {trackIndex + 1}
                </div>
                
                {state.clips.filter(c => c.track === trackIndex).map(clip => (
                  <motion.div
                    key={clip.id}
                    layoutId={clip.id}
                    className={`absolute top-1 bottom-1 rounded-md overflow-hidden cursor-pointer border-2 transition-colors ${
                      state.selectedClipId === clip.id ? 'border-primary bg-primary/20 neon-glow z-10' : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                    style={{ 
                      left: clip.startTime * PIXELS_PER_SECOND,
                      width: clip.duration * PIXELS_PER_SECOND
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectClip(clip.id);
                    }}
                  >
                    <div className="px-2 py-1 h-full flex flex-col justify-between">
                      <span className="text-[10px] font-medium truncate text-white/80">{clip.name}</span>
                      <div className="flex gap-1">
                        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-primary/40 w-1/2" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>

          {/* Playhead */}
          <div 
            className="absolute top-0 bottom-0 w-px bg-primary z-20 pointer-events-none"
            style={{ left: state.currentTime * PIXELS_PER_SECOND }}
          >
            <div className="w-3 h-3 bg-primary rounded-full -ml-[6px] -mt-1 shadow-[0_0_10px_rgba(0,255,255,0.5)]" />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};
