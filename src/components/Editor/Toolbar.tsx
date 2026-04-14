import React from 'react';
import { 
  Download, 
  Upload, 
  Share2, 
  Play, 
  Video, 
  Layers, 
  Zap,
  ChevronDown,
  Monitor
} from 'lucide-react';
import { Button } from '../ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { Badge } from '../ui/badge';

export const Toolbar: React.FC = () => {
  return (
    <div className="h-14 border-b border-white/5 bg-black/40 backdrop-blur-xl flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center neon-glow">
            <Zap className="w-5 h-5 text-black fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-black uppercase tracking-tighter leading-none">3D Ayush</span>
            <span className="text-[9px] text-primary font-bold uppercase tracking-widest leading-none">Pro Editor</span>
          </div>
        </div>

        <nav className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="text-[11px] font-medium text-white/60 hover:text-white">File</Button>
          <Button variant="ghost" size="sm" className="text-[11px] font-medium text-white/60 hover:text-white">Edit</Button>
          <Button variant="ghost" size="sm" className="text-[11px] font-medium text-white/60 hover:text-white">View</Button>
          <Button variant="ghost" size="sm" className="text-[11px] font-medium text-white/60 hover:text-white">AI Tools</Button>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
          <Monitor className="w-3.5 h-3.5 text-white/40" />
          <span className="text-[10px] font-mono text-white/60">4K UHD @ 60FPS</span>
          <ChevronDown className="w-3 h-3 text-white/20" />
        </div>

        <div className="h-6 w-px bg-white/10 mx-1" />

        <Button variant="ghost" size="sm" className="gap-2 text-white/60">
          <Upload className="w-4 h-4" />
          <span className="text-xs">Import</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="sm" className="gap-2 bg-primary text-black hover:bg-primary/90 neon-glow">
              <Download className="w-4 h-4" />
              <span className="text-xs font-bold">Export</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 bg-black/90 border-white/10 backdrop-blur-xl">
            <DropdownMenuItem className="text-xs gap-2">
              <Video className="w-4 h-4" /> MP4 (H.264)
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs gap-2">
              <Layers className="w-4 h-4" /> ProRes 422
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs gap-2">
              <Share2 className="w-4 h-4" /> Direct to YouTube
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
