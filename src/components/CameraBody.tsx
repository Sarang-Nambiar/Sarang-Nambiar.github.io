import { useEffect, useRef, useState } from 'react';
import type { Mode, Photo, Profile } from '../types';
import Dial from './Dial';
import Screen from './Screen';
import styles from '../styles/camera.module.css';

interface Props {
  mode: Mode;
  onToggle: (m: Mode) => void;
  profile: Profile;
  photos: Photo[];
  index: number;
  onStep: (d: number) => void;
}

const BUTTONS: { mode: Exclude<Mode, 'live'>; label: string; icon: string }[] = [
  { mode: 'menu', label: 'Work', icon: '</>' },
  { mode: 'playback', label: 'Photos', icon: '▶' },
  { mode: 'about', label: 'About', icon: 'ME' },
];

export default function CameraBody({ mode, onToggle, profile, photos, index, onStep }: Props) {
  const bodyRef = useRef<HTMLDivElement>(null);
  // Fallback for browsers (e.g. iPhone Safari) that can't fullscreen an element.
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setExpanded(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const toggleFullscreen = () => {
    const el = bodyRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (expanded) {
      setExpanded(false);
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => setExpanded(true));
    } else {
      setExpanded(true);
    }
  };

  // Opening or closing from the screen removes the button that was clicked, so
  // hand keyboard focus to the matching control on the camera body.
  const toggleFromScreen = (m: Mode) => {
    onToggle(m);
    bodyRef.current?.querySelector<HTMLButtonElement>(`[data-mode="${m}"]`)?.focus();
  };

  return (
    <div ref={bodyRef} className={`${styles.body} ${expanded ? styles.expanded : ''}`}>
      <div className={styles.screenWrap}>
        <div className={styles.screen}>
          <Screen
            mode={mode}
            profile={profile}
            photos={photos}
            index={index}
            onStep={onStep}
            onFullscreen={toggleFullscreen}
            onToggle={toggleFromScreen}
          />
        </div>
      </div>
      <nav className={styles.controls} aria-label="Camera controls">
        <div className={styles.buttons}>
          {BUTTONS.map((b) => (
            <button
              key={b.mode}
              type="button"
              data-mode={b.mode}
              className={`${styles.control} ${mode === b.mode ? styles.active : ''}`}
              aria-pressed={mode === b.mode}
              onClick={() => onToggle(b.mode)}
            >
              <span className={styles.btn} aria-hidden="true">{b.icon}</span>
              {b.label}
            </button>
          ))}
          <button
            type="button"
            className={`${styles.control} ${styles.fs}`}
            aria-label="Toggle fullscreen"
            title="Toggle fullscreen"
            onClick={toggleFullscreen}
          >
            <span className={styles.btn} aria-hidden="true">⛶</span>
          </button>
        </div>
        <Dial onStep={onStep} />
      </nav>
    </div>
  );
}
