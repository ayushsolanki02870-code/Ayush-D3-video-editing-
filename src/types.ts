export interface VideoClip {
  id: string;
  name: string;
  url: string;
  duration: number; // in seconds
  startTime: number; // position on timeline
  offset: number; // start point within the source video
  track: number;
  type: 'video' | 'image';
  filters: VideoFilters;
  transform: VideoTransform;
}

export interface VideoFilters {
  brightness: number;
  contrast: number;
  saturation: number;
  blur: number;
  grayscale: number;
  sepia: number;
  hueRotate: number;
  denoise: boolean;
  beauty: number;
}

export interface VideoTransform {
  scale: number;
  x: number;
  y: number;
  rotation: number;
  opacity: number;
}

export interface Subtitle {
  id: string;
  text: string;
  startTime: number;
  endTime: number;
}

export interface EditorState {
  clips: VideoClip[];
  subtitles: Subtitle[];
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  selectedClipId: string | null;
  zoom: number;
}
