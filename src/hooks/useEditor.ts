import { useState, useCallback, useEffect } from 'react';
import { EditorState, VideoClip, Subtitle } from '../types';

const INITIAL_STATE: EditorState = {
  clips: [],
  subtitles: [],
  currentTime: 0,
  duration: 60,
  isPlaying: false,
  selectedClipId: null,
  zoom: 1,
};

export function useEditor() {
  const [state, setState] = useState<EditorState>(() => {
    const saved = localStorage.getItem('3d-ayush-draft');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem('3d-ayush-draft', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state.isPlaying) {
      interval = setInterval(() => {
        setState(prev => {
          if (prev.currentTime >= prev.duration) {
            return { ...prev, isPlaying: false, currentTime: 0 };
          }
          return { ...prev, currentTime: prev.currentTime + 0.05 };
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [state.isPlaying]);

  const togglePlay = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const seek = useCallback((time: number) => {
    setState(prev => ({ ...prev, currentTime: Math.max(0, Math.min(time, prev.duration)) }));
  }, []);

  const selectClip = useCallback((id: string | null) => {
    setState(prev => ({ ...prev, selectedClipId: id }));
  }, []);

  const updateClip = useCallback((updatedClip: VideoClip) => {
    setState(prev => ({
      ...prev,
      clips: prev.clips.map(c => c.id === updatedClip.id ? updatedClip : c)
    }));
  }, []);

  const addClip = useCallback((type: 'video' | 'image') => {
    const newClip: VideoClip = {
      id: Math.random().toString(36).substr(2, 9),
      name: `New ${type === 'video' ? 'Clip' : 'Image'}`,
      url: type === 'video' 
        ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
        : 'https://picsum.photos/seed/video/1920/1080',
      duration: type === 'video' ? 10 : 5,
      startTime: state.currentTime,
      offset: 0,
      track: 0,
      type,
      filters: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        hueRotate: 0,
        denoise: false,
        beauty: 0,
      },
      transform: {
        scale: 1,
        x: 0,
        y: 0,
        rotation: 0,
        opacity: 1,
      }
    };

    setState(prev => ({
      ...prev,
      clips: [...prev.clips, newClip],
      selectedClipId: newClip.id
    }));
  }, [state.currentTime]);

  const deleteClip = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      clips: prev.clips.filter(c => c.id !== id),
      selectedClipId: prev.selectedClipId === id ? null : prev.selectedClipId
    }));
  }, []);

  const addSubtitle = useCallback((subtitle: Subtitle) => {
    setState(prev => ({
      ...prev,
      subtitles: [...prev.subtitles, subtitle]
    }));
  }, []);

  return {
    state,
    togglePlay,
    seek,
    selectClip,
    updateClip,
    addClip,
    deleteClip,
    addSubtitle,
    setZoom: (zoom: number) => setState(prev => ({ ...prev, zoom }))
  };
}
