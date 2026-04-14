import React, { useRef, useEffect } from 'react';
import { VideoClip, EditorState } from '../../types';
import { Play, Pause, SkipBack, SkipForward, Maximize } from 'lucide-react';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';

interface PreviewProps {
  state: EditorState;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
}

export const Preview: React.FC<PreviewProps> = ({ state, onPlayPause, onSeek }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Find the active clip at current time
  const activeClip = state.clips.find(
    clip => state.currentTime >= clip.startTime && state.currentTime <= clip.startTime + clip.duration
  );

  useEffect(() => {
    if (activeClip && videoRef.current) {
      const clipTime = state.currentTime - activeClip.startTime + activeClip.offset;
      if (Math.abs(videoRef.current.currentTime - clipTime) > 0.1) {
        videoRef.current.currentTime = clipTime;
      }
      if (state.isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [activeClip, state.isPlaying, state.currentTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const filterStyle = activeClip ? {
    filter: `
      brightness(${activeClip.filters.brightness + (activeClip.filters.beauty * 0.2)}%) 
      contrast(${activeClip.filters.contrast + (activeClip.filters.beauty * 0.1)}%) 
      saturate(${activeClip.filters.saturation + (activeClip.filters.beauty * 0.1)}%) 
      blur(${activeClip.filters.blur}px) 
      grayscale(${activeClip.filters.grayscale}%) 
      sepia(${activeClip.filters.sepia}%) 
      hue-rotate(${activeClip.filters.hueRotate}deg)
    `,
    transform: `
      translate(${activeClip.transform.x}px, ${activeClip.transform.y}px) 
      scale(${activeClip.transform.scale}) 
      rotate(${activeClip.transform.rotation}deg)
    `,
    opacity: activeClip.transform.opacity
  } : {};

  return (
    <div className="flex flex-col h-full bg-black/40 rounded-xl overflow-hidden glass border border-white/5">
      <div className="relative flex-1 flex items-center justify-center bg-black overflow-hidden">
        {activeClip ? (
          <video
            ref={videoRef}
            src={activeClip.url}
            className="max-w-full max-h-full object-contain transition-all duration-200"
            style={filterStyle}
            muted
            playsInline
          />
        ) : (
          <div className="text-white/20 flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center">
              <Play className="w-8 h-8 opacity-20" />
            </div>
            <p className="text-sm font-medium">No clip active at {formatTime(state.currentTime)}</p>
          </div>
        )}
        
        {/* Subtitles Overlay */}
        {state.subtitles.map(sub => (
          state.currentTime >= sub.startTime && state.currentTime <= sub.endTime && (
            <div key={sub.id} className="absolute bottom-12 left-0 right-0 text-center px-8 pointer-events-none">
              <span className="bg-black/60 text-white px-4 py-1 rounded text-lg font-medium backdrop-blur-sm">
                {sub.text}
              </span>
            </div>
          )
        ))}
      </div>

      <div className="p-4 bg-black/60 backdrop-blur-md border-t border-white/5">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-xs font-mono text-primary w-20">{formatTime(state.currentTime)}</span>
          <Slider
            value={[state.currentTime]}
            max={state.duration || 100}
            step={0.01}
            onValueChange={(v) => {
              const val = Array.isArray(v) ? v[0] : v;
              onSeek(val);
            }}
            className="flex-1"
          />
          <span className="text-xs font-mono text-white/40 w-20 text-right">{formatTime(state.duration)}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white">
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button 
              variant="secondary" 
              size="icon" 
              className="rounded-full w-12 h-12 bg-primary text-black hover:bg-primary/90 neon-glow"
              onClick={onPlayPause}
            >
              {state.isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </Button>
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white">
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-xs text-white/40 hover:text-white">
              1080p HD
            </Button>
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white">
              <Maximize className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
