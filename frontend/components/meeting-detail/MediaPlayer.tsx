'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  AudioLines
} from 'lucide-react';

interface MediaPlayerProps {
  audioUrl?: string;
  currentTime: number;
  onTimeUpdate: (time: number) => void;
  seekTime: number | null;
}

export default function MediaPlayer({ audioUrl, currentTime, onTimeUpdate, seekTime }: MediaPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

  const fallbackAudio = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  useEffect(() => {
    if (seekTime !== null && audioRef.current) {
      audioRef.current.currentTime = seekTime;
      onTimeUpdate(seekTime);
      if (!isPlaying) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  }, [seekTime]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      onTimeUpdate(val);
    }
  };

  const skipSeconds = (sec: number) => {
    if (audioRef.current) {
      const next = Math.max(0, Math.min(duration, audioRef.current.currentTime + sec));
      audioRef.current.currentTime = next;
      onTimeUpdate(next);
    }
  };

  const changeSpeed = () => {
    const rates = [0.75, 1, 1.25, 1.5, 2];
    const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col p-4 rounded-2xl bg-white dark:bg-[#120a2a] border border-slate-200 dark:border-[#2b1752] shadow-sm glow-card">
      <audio
        ref={audioRef}
        src={audioUrl || fallbackAudio}
        onTimeUpdate={() => {
          if (audioRef.current) onTimeUpdate(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Progress Scrubber Bar matching screenshot pink accent */}
      <div className="space-y-1 mb-3">
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          onChange={handleSeek}
          className="w-full h-2 rounded-lg bg-slate-200 dark:bg-[#1a0f3a] accent-[#d946ef] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 font-bold">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls Bar matching Screenshot 2 & 4 */}
      <div className="flex items-center justify-between">
        {/* Left Volume */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1a0f3a] transition-colors"
            suppressHydrationWarning
          >
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setVolume(val);
              setIsMuted(val === 0);
              if (audioRef.current) audioRef.current.volume = val;
            }}
            className="w-16 h-1.5 rounded bg-slate-200 dark:bg-slate-800 accent-[#d946ef] cursor-pointer hidden sm:block"
          />
        </div>

        {/* Center Playback Controls with Pink/Magenta Circle Play Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => skipSeconds(-15)}
            className="p-2.5 rounded-2xl bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-slate-700 dark:text-slate-300 hover:text-[#d946ef] transition-colors font-mono font-bold text-xs"
            title="Skip back 15 seconds"
            suppressHydrationWarning
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Big Magenta Play Button */}
          <button
            onClick={togglePlay}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-[#d946ef] to-[#8b5cf6] hover:from-[#c026d3] hover:to-[#7c3aed] text-white shadow-lg shadow-pink-500/30 transition-all hover:scale-105 active:scale-95"
            suppressHydrationWarning
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>

          <button
            onClick={() => skipSeconds(15)}
            className="p-2.5 rounded-2xl bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-slate-700 dark:text-slate-300 hover:text-[#d946ef] transition-colors font-mono font-bold text-xs"
            title="Skip forward 15 seconds"
            suppressHydrationWarning
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Speed Selector */}
        <div>
          <button
            onClick={changeSpeed}
            className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-[#1a0f3a] border border-slate-200 dark:border-[#341c63] text-xs font-mono text-[#d946ef] font-bold hover:bg-pink-50 transition-colors"
            title="Change playback speed"
            suppressHydrationWarning
          >
            {playbackRate}x
          </button>
        </div>
      </div>
    </div>
  );
}
