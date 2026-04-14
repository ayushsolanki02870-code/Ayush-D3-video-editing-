import React from 'react';
import { EditorState, VideoClip, VideoFilters, VideoTransform } from '../../types';
import { 
  Sparkles, 
  Palette, 
  Type, 
  Music, 
  Wand2, 
  Layers, 
  Settings2,
  Plus,
  Image as ImageIcon,
  Video as VideoIcon,
  Trash2
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Slider } from '../ui/slider';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';

interface SidebarProps {
  state: EditorState;
  onUpdateClip: (clip: VideoClip) => void;
  onAddClip: (type: 'video' | 'image') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ state, onUpdateClip, onAddClip }) => {
  const selectedClip = state.clips.find(c => c.id === state.selectedClipId);

  const updateFilter = (key: keyof VideoFilters, value: number | boolean) => {
    if (!selectedClip) return;
    onUpdateClip({
      ...selectedClip,
      filters: { ...selectedClip.filters, [key]: value }
    });
  };

  const updateTransform = (key: keyof VideoTransform, value: number) => {
    if (!selectedClip) return;
    onUpdateClip({
      ...selectedClip,
      transform: { ...selectedClip.transform, [key]: value }
    });
  };

  return (
    <div className="w-80 h-full bg-black/40 glass border-l border-white/5 flex flex-col">
      <Tabs defaultValue="edit" className="flex-1 flex flex-col">
        <div className="p-2 bg-black/20 border-b border-white/5">
          <TabsList className="grid grid-cols-4 bg-transparent gap-1">
            <TabsTrigger value="media" className="data-[state=active]:bg-white/10 text-white/40"><Plus className="w-4 h-4" /></TabsTrigger>
            <TabsTrigger value="edit" className="data-[state=active]:bg-white/10 text-white/40"><Settings2 className="w-4 h-4" /></TabsTrigger>
            <TabsTrigger value="ai" className="data-[state=active]:bg-white/10 text-white/40"><Wand2 className="w-4 h-4" /></TabsTrigger>
            <TabsTrigger value="text" className="data-[state=active]:bg-white/10 text-white/40"><Type className="w-4 h-4" /></TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1">
          <TabsContent value="media" className="p-4 m-0">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-4">Import Media</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button 
                variant="outline" 
                className="h-24 flex flex-col gap-2 bg-white/5 border-white/10 hover:bg-white/10"
                onClick={() => onAddClip('video')}
              >
                <VideoIcon className="w-6 h-6 text-primary" />
                <span className="text-[10px]">Add Video</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-24 flex flex-col gap-2 bg-white/5 border-white/10 hover:bg-white/10"
                onClick={() => onAddClip('image')}
              >
                <ImageIcon className="w-6 h-6 text-purple-400" />
                <span className="text-[10px]">Add Image</span>
              </Button>
            </div>
            
            <Separator className="my-6 bg-white/5" />
            
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-4">Recent Assets</h3>
            <div className="space-y-2">
              {state.clips.map(clip => (
                <div key={clip.id} className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/5 group">
                  <div className="w-12 h-12 rounded bg-black flex items-center justify-center overflow-hidden">
                    {clip.type === 'video' ? <VideoIcon className="w-4 h-4 opacity-40" /> : <ImageIcon className="w-4 h-4 opacity-40" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-medium truncate text-white/80">{clip.name}</p>
                    <p className="text-[9px] text-white/20">{clip.duration.toFixed(1)}s</p>
                  </div>
                  <Button variant="ghost" size="icon" className="w-6 h-6 opacity-0 group-hover:opacity-100 text-destructive">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="edit" className="p-4 m-0 space-y-6">
            {!selectedClip ? (
              <div className="h-64 flex flex-col items-center justify-center text-center p-8">
                <Settings2 className="w-12 h-12 text-white/5 mb-4" />
                <p className="text-xs text-white/20">Select a clip on the timeline to edit its properties</p>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white/20">Transform</h3>
                    <Badge variant="outline" className="text-[9px] border-primary/20 text-primary">Active</Badge>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Scale</span>
                        <span>{selectedClip.transform.scale.toFixed(2)}x</span>
                      </div>
                      <Slider 
                        value={[selectedClip.transform.scale]} 
                        min={0.1} max={3} step={0.01} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateTransform('scale', val);
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Opacity</span>
                        <span>{Math.round(selectedClip.transform.opacity * 100)}%</span>
                      </div>
                      <Slider 
                        value={[selectedClip.transform.opacity]} 
                        min={0} max={1} step={0.01} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateTransform('opacity', val);
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Rotation</span>
                        <span>{selectedClip.transform.rotation}°</span>
                      </div>
                      <Slider 
                        value={[selectedClip.transform.rotation]} 
                        min={-180} max={180} step={1} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateTransform('rotation', val);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <Separator className="bg-white/5" />

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white/20">Color & Filters</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Brightness</span>
                        <span>{selectedClip.filters.brightness}%</span>
                      </div>
                      <Slider 
                        value={[selectedClip.filters.brightness]} 
                        min={0} max={200} step={1} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateFilter('brightness', val);
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Contrast</span>
                        <span>{selectedClip.filters.contrast}%</span>
                      </div>
                      <Slider 
                        value={[selectedClip.filters.contrast]} 
                        min={0} max={200} step={1} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateFilter('contrast', val);
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Saturation</span>
                        <span>{selectedClip.filters.saturation}%</span>
                      </div>
                      <Slider 
                        value={[selectedClip.filters.saturation]} 
                        min={0} max={200} step={1} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateFilter('saturation', val);
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Beauty</span>
                        <span>{selectedClip.filters.beauty}%</span>
                      </div>
                      <Slider 
                        value={[selectedClip.filters.beauty]} 
                        min={0} max={100} step={1} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateFilter('beauty', val);
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-white/60">
                        <span>Blur</span>
                        <span>{selectedClip.filters.blur}px</span>
                      </div>
                      <Slider 
                        value={[selectedClip.filters.blur]} 
                        min={0} max={20} step={0.5} 
                        onValueChange={(v) => {
                          const val = Array.isArray(v) ? v[0] : v;
                          updateFilter('blur', val);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="ai" className="p-4 m-0 space-y-6">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-widest">AI Magic Tools</h3>
              </div>
              <p className="text-[10px] text-white/40 leading-relaxed">
                Enhance your video with Gemini-powered intelligence.
              </p>
            </div>

            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3 bg-white/5 border-white/10 text-xs py-6">
                <Wand2 className="w-4 h-4 text-cyan-400" />
                <div className="text-left">
                  <p className="font-bold">AI Beauty</p>
                  <p className="text-[9px] text-white/20">Auto-enhance facial features</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 bg-white/5 border-white/10 text-xs py-6">
                <Palette className="w-4 h-4 text-purple-400" />
                <div className="text-left">
                  <p className="font-bold">AI Color Grade</p>
                  <p className="text-[9px] text-white/20">Cinematic look based on mood</p>
                </div>
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3 bg-white/5 border-white/10 text-xs py-6">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <div className="text-left">
                  <p className="font-bold">Super Resolution</p>
                  <p className="text-[9px] text-white/20">Upscale to 4K using AI</p>
                </div>
              </Button>
            </div>
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
};
