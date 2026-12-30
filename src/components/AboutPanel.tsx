import type { Profile } from '../types';
import styles from '../styles/screen.module.css';

export default function AboutPanel({ profile }: { profile: Profile }) {
  return (
    <section className={styles.panel} aria-label="About me">
      <h2>{profile.name}</h2>
      <p className={styles.sub}>{profile.tagline}</p>
      {profile.bio.split('\n\n').map((para) => (
        <p key={para}>{para}</p>
      ))}
      <p className={styles.links}>
        <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.links.flickr} target="_blank" rel="noreferrer">Flickr</a>
      </p>
    </section>
  );
}
