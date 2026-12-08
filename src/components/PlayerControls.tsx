import React, { useRef, useState } from 'react';
import {
  Captions,
  ChevronLeft,
  ChevronRight,
  ListVideo,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { PlaybackSpeed, SceneDefinition } from '../types/presentation';

interface PlayerControlsProps {
  scenes: SceneDefinition[];
  currentSceneIndex: number;
  sceneElapsed: number;
  totalElapsed: number;
  totalDuration: number;
  isPlaying: boolean;
  playbackSpeed: PlaybackSpeed;
  captionsEnabled: boolean;
  isFullscreen: boolean;
  onTogglePlay: () => void;
  onPrevScene: () => void;
  onNextScene: () => void;
  onRestart: () => void;
  onSelectSpeed: (speed: PlaybackSpeed) => void;
  onToggleCaptions: () => void;
  onToggleFullscreen: () => void;
  onSeekGlobal: (globalSeconds: number) => void;
  onJumpToScene: (index: number) => void;
}

function formatTime(totalSec: number): string {
  const clamped = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  scenes,
  currentSceneIndex,
  totalElapsed,
  totalDuration,
  isPlaying,
  playbackSpeed,
  captionsEnabled,
  isFullscreen,
  onTogglePlay,
  onPrevScene,
  onNextScene,
  onRestart,
  onSelectSpeed,
  onToggleCaptions,
  onToggleFullscreen,
  onSeekGlobal,
  onJumpToScene,
}) => {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [hoverInfo, setHoverInfo] = useState<{
    xPercent: number;
    time: number;
    sceneTitle: string;
    sceneNumber: number;
  } | null>(null);
  const [showSceneMenu, setShowSceneMenu] = useState(false);

  const progressPercent = totalDuration > 0 ? Math.min(100, (totalElapsed / totalDuration) * 100) : 0;

  const sceneStarts: number[] = [];
  let acc = 0;
  for (const s of scenes) {
    sceneStarts.push(acc);
    acc += s.durationSeconds;
  }

  const resolveSeekPosition = (clientX: number) => {
    if (!progressRef.current) return null;
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const targetSec = ratio * totalDuration;
    return { ratio, targetSec };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const pos = resolveSeekPosition(e.clientX);
    if (!pos) return;
    let foundIdx = 0;
    for (let i = 0; i < sceneStarts.length; i++) {
      if (pos.targetSec >= sceneStarts[i]) {
        foundIdx = i;
      }
    }
    setHoverInfo({
      xPercent: pos.ratio * 100,
      time: pos.targetSec,
      sceneTitle: scenes[foundIdx].title,
      sceneNumber: scenes[foundIdx].id,
    });
  };

  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const pos = resolveSeekPosition(e.clientX);
    if (!pos) return;
    onSeekGlobal(pos.targetSec);
  };

  const speeds: PlaybackSpeed[] = [1, 1.5, 2];

  return (
    <div className="relative z-40 border-t border-slate-800/80 bg-slate-950/90 px-3 pb-2.5 pt-2 backdrop-blur-md sm:px-5">
      {showSceneMenu && (
        <div className="absolute bottom-full right-3 mb-2 w-80 max-h-72 overflow-y-auto rounded-xl border border-slate-700/80 bg-slate-950/95 p-2 shadow-2xl backdrop-blur-xl sm:right-5">
          <div className="mb-1.5 flex items-center justify-between px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Jump to Scene</span>
            <span>01:00 Total</span>
          </div>
          <div className="space-y-0.5">
            {scenes.map((sc, idx) => {
              const active = idx === currentSceneIndex;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    onJumpToScene(idx);
                    setShowSceneMenu(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <span className="truncate pr-2">
                    <span className="mr-1.5 font-mono-tech text-[10px] text-cyan-400">
                      {String(sc.id).padStart(2, '0')}
                    </span>
                    {sc.title}
                  </span>
                  <span className="shrink-0 font-mono-tech text-[10px] text-slate-500">
                    {formatTime(sc.durationSeconds)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Seekable Video Progress Bar */}
      <div className="relative mb-2">
        {hoverInfo && (
          <div
            className="pointer-events-none absolute -top-9 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700/80 bg-slate-900/95 px-2.5 py-1 text-[10px] text-slate-200 shadow-lg"
            style={{ left: `${Math.min(92, Math.max(8, hoverInfo.xPercent))}%` }}
          >
            <span className="font-mono-tech text-cyan-400 mr-1.5">
              S{String(hoverInfo.sceneNumber).padStart(2, '0')}
            </span>
            <span className="mr-1.5">{hoverInfo.sceneTitle}</span>
            <span className="font-mono-tech text-slate-400">{formatTime(hoverInfo.time)}</span>
          </div>
        )}

        <div
          ref={progressRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverInfo(null)}
          onClick={handleSeekClick}
          role="slider"
          aria-label="Presentation progress"
          aria-valuemin={0}
          aria-valuemax={totalDuration}
          aria-valuenow={Math.floor(totalElapsed)}
          tabIndex={0}
          className="group relative flex h-3.5 cursor-pointer items-center"
        >
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90 transition-all group-hover:h-2">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 transition-[width] duration-150"
              style={{ width: `${progressPercent}%` }}
            />
            {sceneStarts.slice(1).map((startSec, i) => {
              const leftPct = (startSec / totalDuration) * 100;
              return (
                <span
                  key={i}
                  className="absolute top-0 h-full w-[1.5px] bg-slate-950/80"
                  style={{ left: `${leftPct}%` }}
                />
              );
            })}
          </div>
          <div
            className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 opacity-0 shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-opacity group-hover:opacity-100"
            style={{ left: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
          </button>

          <button
            type="button"
            onClick={onPrevScene}
            disabled={currentSceneIndex === 0}
            title="Previous Scene (Left Arrow)"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-slate-700 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onNextScene}
            disabled={currentSceneIndex === scenes.length - 1}
            title="Next Scene (Right Arrow)"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-slate-700 hover:text-white disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onRestart}
            title="Restart Presentation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-slate-700 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <div className="ml-1 flex items-center gap-2 font-mono-tech text-[11px] text-slate-300">
            <span>
              {formatTime(totalElapsed)} <span className="text-slate-600">/</span>{' '}
              <span className="text-slate-400">{formatTime(totalDuration)}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setShowSceneMenu((v) => !v)}
            title="Open Scene Index"
            className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 font-mono-tech text-[11px] text-slate-200 transition hover:border-cyan-500/40"
          >
            <ListVideo className="h-3.5 w-3.5 text-cyan-400" />
            <span>
              {String(currentSceneIndex + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
            </span>
          </button>

          <div className="flex h-8 items-center rounded-lg border border-slate-800 bg-slate-900/80 p-0.5">
            {speeds.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => onSelectSpeed(sp)}
                className={`rounded-md px-1.5 py-1 font-mono-tech text-[10px] transition sm:px-2 ${
                  playbackSpeed === sp
                    ? 'bg-cyan-500/25 text-cyan-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleCaptions}
            title="Toggle Synchronized Captions"
            className={`flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] transition ${
              captionsEnabled
                ? 'border-teal-500/40 bg-teal-500/15 text-teal-200'
                : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Captions className="h-3.5 w-3.5" />
            <span className="hidden sm:inline font-mono-tech text-[10px]">CC</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-slate-700 hover:text-white"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
