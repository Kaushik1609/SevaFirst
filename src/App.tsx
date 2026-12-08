import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SCENES, TOTAL_DURATION_SECONDS } from './data/scenes';
import { PlaybackSpeed } from './types/presentation';
import { LaptopFrame } from './components/LaptopFrame';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { PipelineBar } from './components/PipelineBar';
import { SceneRenderer } from './components/scenes/SceneRenderer';
import { CaptionBar } from './components/CaptionBar';
import { PlayerControls } from './components/PlayerControls';

export function App() {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [sceneElapsed, setSceneElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeed>(1);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const currentScene = SCENES[currentSceneIndex];

  // Compute cumulative global elapsed seconds
  const totalElapsed = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < currentSceneIndex; i++) {
      sum += SCENES[i].durationSeconds;
    }
    return sum + sceneElapsed;
  }, [currentSceneIndex, sceneElapsed]);

  // Active synchronized caption
  const activeCaption = useMemo(() => {
    const match = currentScene.captions.find(
      (c) => sceneElapsed >= c.startSec && sceneElapsed < c.endSec,
    );
    if (match) return match.text;
    const last = currentScene.captions[currentScene.captions.length - 1];
    return sceneElapsed >= last.startSec ? last.text : currentScene.captions[0]?.text ?? '';
  }, [currentScene, sceneElapsed]);

  // Playback timer with automatic scene progression
  useEffect(() => {
    if (!isPlaying) return;

    const tickMs = 80;
    const interval = window.setInterval(() => {
      setSceneElapsed((prev) => {
        const next = prev + (tickMs / 1000) * playbackSpeed;
        if (next >= currentScene.durationSeconds) {
          if (currentSceneIndex < SCENES.length - 1) {
            setCurrentSceneIndex((idx) => idx + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return currentScene.durationSeconds;
          }
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [isPlaying, playbackSpeed, currentScene.durationSeconds, currentSceneIndex]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (
        !prev &&
        currentSceneIndex === SCENES.length - 1 &&
        sceneElapsed >= currentScene.durationSeconds - 0.1
      ) {
        setCurrentSceneIndex(0);
        setSceneElapsed(0);
      }
      return !prev;
    });
  }, [currentSceneIndex, sceneElapsed, currentScene.durationSeconds]);

  const handlePrevScene = useCallback(() => {
    if (currentSceneIndex > 0) {
      setCurrentSceneIndex((idx) => idx - 1);
      setSceneElapsed(0);
    }
  }, [currentSceneIndex]);

  const handleNextScene = useCallback(() => {
    if (currentSceneIndex < SCENES.length - 1) {
      setCurrentSceneIndex((idx) => idx + 1);
      setSceneElapsed(0);
    }
  }, [currentSceneIndex]);

  const handleRestart = useCallback(() => {
    setCurrentSceneIndex(0);
    setSceneElapsed(0);
    setIsPlaying(true);
  }, []);

  const handleJumpToScene = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, index));
    setCurrentSceneIndex(clamped);
    setSceneElapsed(0);
  }, []);

  const handleSeekGlobal = useCallback((globalSeconds: number) => {
    let remaining = Math.max(0, Math.min(TOTAL_DURATION_SECONDS, globalSeconds));
    for (let i = 0; i < SCENES.length; i++) {
      if (remaining <= SCENES[i].durationSeconds || i === SCENES.length - 1) {
        setCurrentSceneIndex(i);
        setSceneElapsed(Math.min(SCENES[i].durationSeconds, remaining));
        break;
      }
      remaining -= SCENES[i].durationSeconds;
    }
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard shortcuts: Space (play/pause), Left Arrow (prev), Right Arrow (next), F (fullscreen)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrevScene();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNextScene();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void handleToggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTogglePlay, handlePrevScene, handleNextScene, handleToggleFullscreen]);

  return (
    <div ref={stageContainerRef} className="h-screen w-screen overflow-hidden bg-[#020611]">
      <LaptopFrame isFullscreen={isFullscreen}>
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
          <AmbientBackdrop />

          {/* Live Process-to-Process Workflow Bar */}
          <PipelineBar currentSceneId={currentScene.id} onJumpToScene={handleJumpToScene} />

          {/* Scene Stage with Smooth Transitions */}
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.28, ease: 'easeInOut' }}
                className="h-full w-full"
              >
                <SceneRenderer scene={currentScene} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Synchronized Captions */}
          <CaptionBar visible={captionsEnabled} text={activeCaption} />

          {/* Video Player Controls */}
          <PlayerControls
            scenes={SCENES}
            currentSceneIndex={currentSceneIndex}
            sceneElapsed={sceneElapsed}
            totalElapsed={totalElapsed}
            totalDuration={TOTAL_DURATION_SECONDS}
            isPlaying={isPlaying}
            playbackSpeed={playbackSpeed}
            captionsEnabled={captionsEnabled}
            isFullscreen={isFullscreen}
            onTogglePlay={handleTogglePlay}
            onPrevScene={handlePrevScene}
            onNextScene={handleNextScene}
            onRestart={handleRestart}
            onSelectSpeed={setPlaybackSpeed}
            onToggleCaptions={() => setCaptionsEnabled((c) => !c)}
            onToggleFullscreen={() => void handleToggleFullscreen()}
            onSeekGlobal={handleSeekGlobal}
            onJumpToScene={handleJumpToScene}
          />
        </div>
      </LaptopFrame>
    </div>
  );
}

export default App;
