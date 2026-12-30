import type { Mode, Photo, Profile } from '../types';
import FileExplorer from './FileExplorer';
import LiveView from './LiveView';
import Playback from './Playback';
import ScreenHeader from './ScreenHeader';
import AboutPanel from './AboutPanel';
import styles from '../styles/screen.module.css';

interface Props {
  mode: Mode;
  profile: Profile;
  photos: Photo[];
  index: number;
  onStep: (d: number) => void;
  onFullscreen: () => void;
  onToggle: (m: Mode) => void;
}

export default function Screen({ mode, profile, photos, index, onStep, onFullscreen, onToggle }: Props) {
  const close = () => onToggle(mode);

  if (mode === 'live') {
    const hero = photos.find((p) => p.id === profile.heroPhoto) ?? photos[0];
    return <LiveView profile={profile} photo={hero} onOpen={onToggle} />;
  }
  if (mode === 'playback') {
    return (
      <>
        <Playback photos={photos} index={index} onStep={onStep} onFullscreen={onFullscreen} />
        <ScreenHeader label="Photos" onClose={close} />
      </>
    );
  }
  return (
    <div className={styles.live}>
      <ScreenHeader label={mode === 'menu' ? 'Work' : 'About'} onClose={close} />
      {mode === 'menu' ? <FileExplorer /> : <AboutPanel profile={profile} />}
    </div>
  );
}
