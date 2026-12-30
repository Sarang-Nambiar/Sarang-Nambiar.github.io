import { useEffect, useState } from 'react';
import type { Mode, Photo, Profile } from '../types';
import { assetUrl } from '../assetUrl';
import styles from '../styles/live.module.css';

interface Props {
  profile: Profile;
  photo: Photo;
  onOpen: (m: Mode) => void;
}

// The camera pulls focus once per visit, not every time live view reopens.
let hasFocused = false;

export default function LiveView({ profile, photo, onOpen }: Props) {
  const [focusing] = useState(() => !hasFocused);
  useEffect(() => { hasFocused = true; }, []);

  return (
    <section className={`${styles.view} ${focusing ? styles.focusing : ''}`} aria-label="Introduction">
      <img
        className={styles.photo}
        src={assetUrl(photo.large)}
        srcSet={`${assetUrl(photo.small)} 1280w, ${assetUrl(photo.large)} 2560w`}
        sizes="(orientation: portrait) 180vw, 930px"
        alt=""
        fetchPriority="high"
        draggable={false}
      />
      <div className={styles.intro}>
        <h1>{profile.headline}</h1>
        <p>{profile.intro}</p>
        <div className={styles.actions}>
          <button type="button" onClick={() => onOpen('menu')}>View work</button>
          <button type="button" onClick={() => onOpen('playback')}>View photos</button>
        </div>
      </div>
    </section>
  );
}
